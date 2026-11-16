import type {
  ProgramConfig,
  StatItem,
  CurriculumStage,
  DivisionSummary,
  DivisionDetail,
  AdmissionInfo,
  FacultySummary,
  FacultyDetail,
  Facility,
  Publication,
} from "@/types";

let serverPromise: Promise<string> | null = null;

async function getBaseUrl(): Promise<string> {
  // If running in browser, relative URL works directly
  if (typeof window !== "undefined") {
    return "";
  }

  // If explicit environment base URL is provided
  if (process.env.API_BASE_URL) {
    return process.env.API_BASE_URL.replace(/\/$/, "");
  }

  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, "");
  }

  // If a dev server is already listening on PORT, use it
  const port = process.env.PORT || "3000";
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/v1/program-config.json`, {
      method: "HEAD",
    });
    if (res.ok) {
      return `http://127.0.0.1:${port}`;
    }
  } catch {
    // Port not open yet, will fallback to internal HTTP server below
  }

  // If on server during Next.js SSG build (where no dev server is listening),
  // spin up a lightweight internal HTTP server serving the public JSON API endpoints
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
            res.end(JSON.stringify({ error: "Endpoint not found" }));
          }
        });

        server.listen(0, "127.0.0.1", () => {
          const address = server.address();
          const boundPort = typeof address === "object" && address ? address.port : 0;
          // Unref to avoid holding the event loop open after all builds complete
          server.unref();
          resolve(`http://127.0.0.1:${boundPort}`);
        });
      });
    })();
  }

  return serverPromise;
}

export async function fetchJsonApi<T>(endpoint: string): Promise<T> {
  const baseUrl = await getBaseUrl();
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${baseUrl}${normalizedEndpoint}`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP fetch failed for [${url}]: ${response.status} ${response.statusText}`);
  }

  return (await response.json()) as T;
}

export async function getProgramConfig(): Promise<ProgramConfig> {
  return fetchJsonApi<ProgramConfig>("/api/v1/program-config.json");
}

export async function getStats(): Promise<StatItem[]> {
  return fetchJsonApi<StatItem[]>("/api/v1/stats.json");
}

export async function getCurriculumStages(): Promise<CurriculumStage[]> {
  return fetchJsonApi<CurriculumStage[]>("/api/v1/curriculum/stages.json");
}

export async function getDivisions(): Promise<DivisionSummary[]> {
  return fetchJsonApi<DivisionSummary[]>("/api/v1/divisions/index.json");
}

export async function getDivisionById(id: string): Promise<DivisionDetail | null> {
  try {
    return await fetchJsonApi<DivisionDetail>(`/api/v1/divisions/${id}.json`);
  } catch {
    return null;
  }
}

export async function getAdmissionInfo(): Promise<AdmissionInfo> {
  return fetchJsonApi<AdmissionInfo>("/api/v1/admission/requirements.json");
}

export async function getFacultyList(): Promise<FacultySummary[]> {
  return fetchJsonApi<FacultySummary[]>("/api/v1/faculty/index.json");
}

export async function getFacultyBySlug(slug: string): Promise<FacultyDetail | null> {
  try {
    return await fetchJsonApi<FacultyDetail>(`/api/v1/faculty/${slug}.json`);
  } catch {
    return null;
  }
}

export async function getFacilities(): Promise<Facility[]> {
  return fetchJsonApi<Facility[]>("/api/v1/facilities.json");
}

export async function getPublications(): Promise<Publication[]> {
  return fetchJsonApi<Publication[]>("/api/v1/research/publications.json");
}
