export const EmptyBorder = {
    topleft:"",
    bottomLeft:"",
    vertical:"",
    topright:"",
    bottomright:"",
    horizontal:"",
    bottomT:"",
    topt:"",
    cross:"",
    leftT:"",
    rightT:"",
}

export const SplitBorder = {
    border: ["left" as const, "right" as const],
    customBorderChars: {
        ...EmptyBorder,
        vertical: "┃",
    },
}