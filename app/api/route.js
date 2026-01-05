import dbConnect from "../lib/dbConnect";


// Post Api Data ============================
export async function POST(req) {
  const postItems = await req.json();
  const data = await dbConnect("info").insertOne(postItems)

  return Response.json(data)
}