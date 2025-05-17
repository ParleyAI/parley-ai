import type { Product } from "@prisma/client";
import { readFileSync } from "fs";

export function chatInstruction(product: Product) {
    console.log("Generating instruction for product", product)

    let instruction = readFileSync("./instruction.md", "utf-8")

    console.log("Instruction template", instruction)

    instruction = instruction.replaceAll("{{product_name}}", product.name)
    instruction = instruction.replaceAll("{{price}}", product.price.toString())
    instruction = instruction.replaceAll("{{currency}}", product.currency)
    instruction = instruction.replaceAll("{{description}}", product.description)
    instruction = instruction.replaceAll("{{minimum_price}}", product.minimumPrice.toString())

    return instruction
}