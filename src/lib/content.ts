import type {
  AdmissionContent,
  CurriculumContent,
  Division,
  DivisionsContent,
  FacilitiesContent,
  FacultyContent,
  FacultyMember,
  HomeContent,
  ResearchContent,
  SiteContent,
} from "@/types";

let serverPromise: Promise<string> | null = null;

async function getBaseUrl(): Promise<string> {
  // In browser runtime, relative URLs fetch directly from /content/*.json
  if (typeof window !== "undefined") {
    return "";
  }

  if (process.env.CONTENT_BASE_URL) {
    return process.env.CONTENT_BASE_URL.replace(/\/$/, "");
  }

  if (process.env.NEXT_PUBLIC_CONTENT_URL) {
    return process.env.NEXT_PUBLIC_CONTENT_URL.replace(/\/$/, "");
  }

  const port = process.env.PORT || "3000";
  try {
    const res = await fetch(`http://127.0.0.1:${port}/content/site.json`, {
      method: "HEAD",
    });
    if (res.ok) {
      return `http://127.0.0.1:${port}`;
    }
  } catch {
    // Fallback to temporary internal HTTP server during Next.js SSG build
  }

  if (!serverPromise) {
    serverPromise = (async () => {
      const http = await import("node:http");
      const fs = await import("node:fs");
      const path = await import("node:path");

      return new Promise<string>((resolve) => {
        const server = http.createServer((req, res) => {
          const rawUrl = req.url || "/";
          const parsedPath = rawUrl.split("?")[0];
          const filePath = path.join(process.cwd(), "public", parsedPath);

          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            res.writeHead(200, {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*",
            });
            fs.createReadStream(filePath).pipe(res);
          } else {
            res.writeHead(404, {
              "Content-Type": "application/json",
            });
            res.end(JSON.stringify({ error: "Content file not found" }));
          }
        });

        server.listen(0, "127.0.0.1", () => {
          const address = server.address();
          const boundPort = typeof address === "object" && address ? address.port : 0;
          server.unref();
          resolve(`http://127.0.0.1:${boundPort}`);
        });
      });
    })();
  }

  return serverPromise;
}

export async function fetchContent<T>(fileName: string): Promise<T> {
  const baseUrl = await getBaseUrl();
  const normalized = fileName.startsWith("/") ? fileName : `/content/${fileName}`;
  const url = `${baseUrl}${normalized}`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch content [${url}]: ${response.status} ${response.statusText}`);
  }

  return (await response.json()) as T;
}

export function getSiteContent(): Promise<SiteContent> {
  return fetchContent<SiteContent>("site.json");
}

export function getHomeContent(): Promise<HomeContent> {
  return fetchContent<HomeContent>("home.json");
}

export function getCurriculumContent(): Promise<CurriculumContent> {
  return fetchContent<CurriculumContent>("curriculum.json");
}

export function getDivisionsContent(): Promise<DivisionsContent> {
  return fetchContent<DivisionsContent>("divisions.json");
}

export async function getDivisionById(id: string): Promise<Division | null> {
  const data = await getDivisionsContent();
  return data.items.find((item) => item.id === id) ?? null;
}

export function getFacultyContent(): Promise<FacultyContent> {
  return fetchContent<FacultyContent>("faculty.json");
}

export async function getFacultyBySlug(slug: string): Promise<FacultyMember | null> {
  const data = await getFacultyContent();
  return data.items.find((item) => item.slug === slug) ?? null;
}

export function getFacilitiesContent(): Promise<FacilitiesContent> {
  return fetchContent<FacilitiesContent>("facilities.json");
}

export function getResearchContent(): Promise<ResearchContent> {
  return fetchContent<ResearchContent>("research.json");
}

export function getAdmissionContent(): Promise<AdmissionContent> {
  return fetchContent<AdmissionContent>("admission.json");
}
