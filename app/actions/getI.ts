"use server";

import fs from "fs";
import path from "path";

export async function getInsights(
  ecosystem: string,
  name: string,
  version: string 
) {
  try {
    // this line showa api on terminal console.log("Calling SafeDep API for:", ecosystem, name, version)
    const res = await fetch(
      `https://api.safedep.io/insights/v1/packages/${ecosystem}/${name}/${version}`,
      {
        headers: {
          "X-Tenant-Id": process.env.SAFEDEP_TENANT_ID!,
          Authorization: `Bearer ${process.env.SAFEDEP_API_KEY!}`,
        },
        cache: "no-store",
      }
    );

    if (res.ok) {
      return res.json();
    }
  } catch (e) {
   
  }

  
  const filePath = path.join(
    process.cwd(),
    "app/mocks/insights-sample.json"
  );

  const file = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(file);
}
