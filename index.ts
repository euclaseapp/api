export function print(data: any) {
  console.log(JSON.stringify({ method: "print", params: data }));
}
