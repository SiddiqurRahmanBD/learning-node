import type { IncomingMessage, ServerResponse } from "http";
import { insertProduct, readProduct } from "../service/productService";
import type { Iproduct } from "../types/productType";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

export const productsController = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const url = req.url;
  const method = req.method;
  const urlParts = url?.split("/");
  // console.log(urlParts);
  const id =
    urlParts && urlParts[1] === "products" ? Number(urlParts[2]) : null;
  // console.log("This is the actual id: ", id);

  if (url === "/products" && method === "GET") {
    // Get all products
    try {
      const products = readProduct();
      return sendResponse(
        res,
        200,
        true,
        "Product retrieved successfully",
        products,
      );
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!", error);
    }
  } else if (method === "GET" && id !== null) {
    // Get Single Product
    const products = readProduct();
    const product = products.find((p: Iproduct) => p.id === id);
    console.log(product);
    if (!product) {
      return sendResponse(res, 404, false, "Product is not found!");
    }
    try {
      const products = readProduct();
      return sendResponse(
        res,
        200,
        true,
        "Product retrieved successfully",
        products,
      );
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!", error);
    }
  } else if (method === "POST" && url === "/products") {
    //Created new product by using POST Method
    const body = await parseBody(req);
    // console.log("Body", body);
    const products = readProduct();
    const newProduct = {
      id: Date.now(),
      ...body,
    };
    // console.log(newProduct);
    products.push(newProduct);
    // console.log(products);
    insertProduct(products);
   try {
    return sendResponse(res, 200, true, "Product Created successfully", products);
   } catch (error) {
     return sendResponse(res, 500, false, "Something went wrong!", error);
   }
    // res.writeHead(200, { "content-type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Products Created successfully",
    //     data: products,
    //   }),
    // );
  } else if (method === "PUT" && id !== null) {
    const body = await parseBody(req);
    const products = readProduct();

    const index = products.findIndex((p: Iproduct) => p.id === id);
    // console.log(index);
    if (index < 0) {
      return sendResponse(res, 404, false, "Product is not found!");
      // res.writeHead(404, { "content-type": "application/json" });
      // res.end(
      //   JSON.stringify({
      //     message: "Product is not found!",
      //     data: products,
      //   }),
      // );
    }
    // console.log(products[index]);
    products[index] = { id: products[index].id, ...body };
    insertProduct(products);
     try {
       return sendResponse(
         res,
         200,
         true,
         "Product is Updated!",
         products[index],
       );
     } catch (error) {
       return sendResponse(res, 500, false, "Something went wrong!", error);
     }
    // res.writeHead(200, { "content-type": "application/json" });

    // res.end(
    //   JSON.stringify({
    //     message: "Product is Updated!",
    //     data: products[index],
    //   }),
    // );
  } else if (method === "DELETE" && id !== null) {
    const products = readProduct();
    const index = products.findIndex((p: Iproduct) => p.id === id);
    if (index < 0) {
      return sendResponse(res, 500, false, "Something went wrong!");
      // res.writeHead(404, { "content-type": "application/json" });
      // res.end(
      //   JSON.stringify({
      //     message: "Product is not found!",
      //     data: null,
      //   }),
      // );
    }
    products.splice(index, 1);

    insertProduct(products);
    try {
      return sendResponse(res, 200, true, "Product is Deleted!", null);
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!", error);
    }
    // res.writeHead(200, { "content-type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Product is Deleted!",
    //     data: null,
    //   }),
    // );
  }
};
