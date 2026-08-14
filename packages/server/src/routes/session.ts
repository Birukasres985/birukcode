import { Hono } from "hono"; 
//import { HTTPException } from 'hono/http-exception'; 
import { zValidator } from "@hono/zod-validator"; 
import * as Sentry from "@sentry/hono/bun";
import { z } from "zod"; 
import { db  } from "@birukcode/database";
import { Role,Mode,MessageStatus } from "@birukcode/database/enumus";
import { findSupportedChatModel } from "@birukcode/shared"; 
import { cwd, title } from "node:process";
import path from "node:path";


const createSessionSchema = z.object({ 
  title: z.string(), 
  cwd: z.string().optional(), 
  initialMessage: z.object({ 
    role: z.enum(Role), 
    content: z.string(), 
    mode: z.enum(Mode), 
    model: z.string().refine((id) => !!findSupportedChatModel(id), "unsupported model"), 
  }).optional(), 
}); 

const createSessionValidator = zValidator( 
  "json", createSessionSchema, (result, c) => { 
    if (!result.success) { 
      Sentry.logger.warn("Session creation validation failed", {
        path: c.req.path,
        issues: result.error.issues.length,
      });
    } 
  }
); 

const app = new Hono() 
  .get("/", async (c) => { 
    const sessions = await db.session.findMany({
        orderBy: {createdAt:"desc"},
        select:{
            id: true,
            title: true,
            createdAt: true,
        }
    });

    Sentry.logger.info("Listed sessions", {
      count: sessions.length,
    });

    return c.json(sessions);
  }) 
  .get("/:id", async (c) => {

  const id = c.req.param("id"); 
    
    const session = await db.session.findUnique({
        where:{id},
        include:{messages: {orderBy: {createdAt:"asc"}},}
    })


    if (!session) { 
      Sentry.logger.warn("Session not found", {
        sessionId: id,
      });

      return c.json({ error: "Session not found" }, 404); 
    }
      
    Sentry.logger.info("Loaded Session", {
        sessionId: session.id,
        messageCount: session.messages.length,
      })
     
    return c.json(session); 
  }) 
  .post("/", createSessionValidator, async (c) => { 

      //  await new Promise((r)=> setTimeout(r, 5000))

   // throw new HTTPException(
        //500,
       // {message :"mock error"}
   // )
    const { initialMessage, ...data } = c.req.valid("json"); 
  
    const session = await db.session.create({
        data: {
            ...data,
            userId:"mock-user",
            ...(initialMessage && {
                messages: {
                    create:{
                        ...initialMessage,
                        status: MessageStatus.COMPLETE,
                    }
                }
            })
        },
        include:{ messages: true},
    });

     Sentry.logger.info("Created Session", {
        sessionId: session.id,
        title: session.title,
        cwd:session.cwd,
      });

    return c.json(session,201);
  }); 

export default app;
