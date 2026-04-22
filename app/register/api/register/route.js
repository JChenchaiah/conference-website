export async function POST(request){

  const body = await request.json()

  console.log("User Data:", body)

  return Response.json({
    message:"Registration Successful"
  })

}