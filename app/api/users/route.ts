export async function GET() {
  return Response.json([
    { id: "001", name: "saya", role: "user" },
    { id: "002", name: "User 2", role: "user" },
    { id: "003", name: "User 3", role: "user" },
  ]);
}