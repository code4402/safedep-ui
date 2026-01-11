import { getInsights } from "@/app/actions/getI";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type PageProps = {
  params: Promise<{
    ecosystem: string;
    name: string;
    version: string;
  }>;
};

export default async function PackagePage({ params }: PageProps) {
  const { ecosystem, name, version } = await params;

  const data = await getInsights(ecosystem, name, version);

  if (!data) {
    return <div className="p-6">No data available</div>;
  }

  const pkg = data.packageVersion;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
     
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">{pkg.package.name}</h1>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{pkg.version}</Badge>
          <span className="text-sm text-muted-foreground">
            {pkg.package.ecosystem}
          </span>
        </div>
      </div>

      
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="vulnerabilities">Vulnerabilities</TabsTrigger>
          <TabsTrigger value="versions">Versions</TabsTrigger>
          <TabsTrigger value="license">License</TabsTrigger>
        </TabsList>

      
        <TabsContent value="overview" className="space-y-6">
         
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Risk Score</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">
                {data.insight.risk?.score ?? "N/A"}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vulnerabilities</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">
                {data.insight.vulnerabilities?.length ?? 0}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Malware</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">
                {data.insight.malware?.length ? "Detected" : "None"}
              </CardContent>
            </Card>
          </div>

       
          <Card>
            <CardHeader>
              <CardTitle>Dependencies</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Package</TableHead>
                    <TableHead>Version</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.insight.dependencies.slice(0, 5).map((dep: any) => (
                    <TableRow key={dep.package.name}>
                      <TableCell>{dep.package.name}</TableCell>
                      <TableCell>{dep.version}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

         
          <Card>
            <CardHeader>
              <CardTitle>Malysis</CardTitle>
            </CardHeader>
            <CardContent>
              {data.insight.malware?.length ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Severity</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.insight.malware.map((m: any, i: number) => (
                      <TableRow key={i}>
                        <TableCell>{m.name ?? "Unknown"}</TableCell>
                        <TableCell>{m.type ?? "—"}</TableCell>
                        <TableCell>{m.severity ?? "—"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No malware detected for this package.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

      
        <TabsContent value="vulnerabilities">
  <Card>
    <CardHeader>
      <CardTitle>Vulnerabilities</CardTitle>
    </CardHeader>
    <CardContent>
      {data.insight.vulnerabilities?.length ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Package</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.insight.vulnerabilities.map((v: any, i: number) => (
              <TableRow key={i}>
                <TableCell>
                  {typeof v.id === "string" ? v.id : v.id?.value ?? "—"}
                </TableCell>
                <TableCell>
                  {typeof v.severity === "string"
                    ? v.severity
                    : v.severity?.type ?? "—"}
                </TableCell>
                <TableCell>
                  {v.package?.name ?? "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <p className="text-sm text-muted-foreground">
          No vulnerabilities found.
        </p>
      )}
    </CardContent>
  </Card>
</TabsContent>

        
        <TabsContent value="versions">
          <Card>
            <CardHeader>
              <CardTitle>Available Versions</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-4 space-y-1">
                {(pkg.package.versions ?? []).slice(0, 10).map((v: string) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

       
        <TabsContent value="license">
  <Card>
    <CardHeader>
      <CardTitle>License</CardTitle>
    </CardHeader>
    <CardContent>
      {pkg.package.license ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>License</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>{pkg.package.license}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ) : (
        <p className="text-sm text-muted-foreground">
          License information not available.
        </p>
      )}
    </CardContent>
  </Card>
</TabsContent>


      </Tabs>
    </div>
  );
}
