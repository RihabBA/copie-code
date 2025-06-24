
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const AdminDashboard = () => {
  // Dummy data for book approvals
  const pendingBooks = [
    {
      id: 501,
      title: "The Secret Garden (Audiobook)",
      author: "Jane Publisher",
      category: "Fiction",
      submitted: "Apr 28, 2025",
      type: "audiobook",
    },
    {
      id: 502,
      title: "Advanced Web Development",
      author: "Tech Publisher",
      category: "Technology",
      submitted: "Apr 29, 2025",
      type: "ebook",
    },
    {
      id: 503,
      title: "Cooking with Passion",
      author: "Food Enthusiast",
      category: "Cooking",
      submitted: "Apr 30, 2025",
      type: "ebook",
    },
  ];

  // Chart data
  const userData = [
    { name: "Readers", value: 1245 },
    { name: "Publishers", value: 87 },
    { name: "Admins", value: 3 },
  ];

  const bookData = [
    { name: "eBooks", value: 423 },
    { name: "Audiobooks", value: 198 },
  ];

  const COLORS = ["#1976D2", "#64B5F6", "#0D47A1", "#2196F3"];

  const handleApprove = (id: number) => {
    toast.success(`Book #${id} approved!`);
  };

  const handleReject = (id: number) => {
    toast.error(`Book #${id} rejected.`);
  };

  return (
    <AppLayout>
      <div className="container py-8 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        <Tabs defaultValue="approvals">
          <TabsList className="mb-6">
            <TabsTrigger value="approvals">Book Approvals</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="approvals">
            <Card>
              <CardHeader>
                <CardTitle>Pending Book Approvals</CardTitle>
                <CardDescription>
                  Review and approve submitted books
                </CardDescription>
              </CardHeader>
              <CardContent>
                {pendingBooks.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-muted-foreground">
                      No books pending approval
                    </p>
                  </div>
                ) : (
                  <div className="border rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-muted">
                          <tr>
                            <th className="py-3 px-4 text-left">Title</th>
                            <th className="py-3 px-4 text-left">Author</th>
                            <th className="py-3 px-4 text-left">Category</th>
                            <th className="py-3 px-4 text-left">Type</th>
                            <th className="py-3 px-4 text-left">Submitted</th>
                            <th className="py-3 px-4 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {pendingBooks.map((book) => (
                            <tr key={book.id}>
                              <td className="py-3 px-4">{book.title}</td>
                              <td className="py-3 px-4">{book.author}</td>
                              <td className="py-3 px-4">{book.category}</td>
                              <td className="py-3 px-4 capitalize">
                                {book.type}
                              </td>
                              <td className="py-3 px-4">{book.submitted}</td>
                              <td className="py-3 px-4">
                                <div className="flex justify-center gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleReject(book.id)}
                                  >
                                    Reject
                                  </Button>
                                  <Button
                                    className="bg-green-600 hover:bg-green-700"
                                    size="sm"
                                    onClick={() => handleApprove(book.id)}
                                  >
                                    Approve
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Users
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">1,335</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    New Users (Last 30 days)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">87</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Active Users (Today)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">243</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>User Distribution</CardTitle>
                <CardDescription>
                  Breakdown of users by role
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <div className="h-[300px] w-[500px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={userData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({
                          cx,
                          cy,
                          midAngle,
                          innerRadius,
                          outerRadius,
                          percent,
                          name,
                        }) => {
                          const radius = outerRadius + 10;
                          const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
                          const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
                          return (
                            <text
                              x={x}
                              y={y}
                              textAnchor={x > cx ? "start" : "end"}
                              dominantBaseline="central"
                              fill="#888888"
                              fontSize={12}
                            >
                              {name} ({(percent * 100).toFixed(0)}%)
                            </text>
                          );
                        }}
                      >
                        {userData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Books
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">621</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Sales
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">5,281</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Revenue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">$42,389</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Book Distribution</CardTitle>
                <CardDescription>
                  Breakdown of books by type
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <div className="h-[300px] w-[500px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={bookData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({
                          cx,
                          cy,
                          midAngle,
                          innerRadius,
                          outerRadius,
                          percent,
                          name,
                        }) => {
                          const radius = outerRadius + 10;
                          const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
                          const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
                          return (
                            <text
                              x={x}
                              y={y}
                              textAnchor={x > cx ? "start" : "end"}
                              dominantBaseline="central"
                              fill="#888888"
                              fontSize={12}
                            >
                              {name} ({(percent * 100).toFixed(0)}%)
                            </text>
                          );
                        }}
                      >
                        {bookData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
                <CardDescription>
                  Configure platform settings and permissions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-medium">General Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Platform Name
                      </label>
                      <input
                        type="text"
                        className="w-full p-2 border rounded"
                        defaultValue="Bookly"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        className="w-full p-2 border rounded"
                        defaultValue="contact@bookly.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium">Approval Settings</h3>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="auto-approve" checked readOnly />
                    <label htmlFor="auto-approve" className="cursor-pointer">
                      Require admin approval for new books
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="auto-approve-publishers"
                      checked
                      readOnly
                    />
                    <label
                      htmlFor="auto-approve-publishers"
                      className="cursor-pointer"
                    >
                      Require verification for new publisher accounts
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium">Payment Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Transaction Fee (%)
                      </label>
                      <input
                        type="number"
                        className="w-full p-2 border rounded"
                        defaultValue="5"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Payment Gateway
                      </label>
                      <select className="w-full p-2 border rounded">
                        <option value="clicktopay">ClickToPay</option>
                        <option value="stripe">Stripe</option>
                        <option value="paypal">PayPal</option>
                      </select>
                    </div>
                  </div>
                </div>
              </CardContent>
              <div className="px-6 py-4 border-t">
                <Button className="blue-gradient">Save Changes</Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default AdminDashboard;
