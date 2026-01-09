import {z} from "zod";

const TrainModel = z.object({
    name:z.string(),
    type:z.enum(["Man","Women","Others"]),
    age:z.number(),
    ethinicity:z.enum(["White",
        "Black",
        "Asian American",
        "East Asian",
        "South Asian",
        "South-East Asian",
        "Middle East Asian",
        "Pacific",
        "Hispanic"]),

    eyeColor:z.enum(["Brown","Blue","Hazel","Gray"]),
    bald:z.boolean(),
    images:z.array(z.string())
})

export const GenerateImage =z.object({
    prompt:z.string(),
    modelId:z.string(),
    num:z.number()
})

export const GenerateImagesFromPack = z.object({
    modelId:z.string(),
    packId:z.string()
})

