type responseItemType = {
  id: string;
  name: string;
};

export default async function fetchNames() {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";
  let data: responseItemType[] | [] = [];
  try {
    const response = await fetch(url);
    data = (await response.json()) as responseItemType[];
  } catch (err) {
    console.log(err);
  }
  return data;
}
