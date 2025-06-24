
import React, { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Upload, Book, BookText, PlayCircle, X, Plus } from "lucide-react";

const PublisherDashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadType, setUploadType] = useState<'ebook' | 'audiobook'>('ebook');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  
  // New category state
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categories, setCategories] = useState([
    { id: 'fiction', name: 'Fiction' },
    { id: 'non-fiction', name: 'Non-Fiction' },
    { id: 'science-fiction', name: 'Science Fiction' },
    { id: 'mystery', name: 'Mystery' },
    { id: 'biography', name: 'Biography' },
    { id: 'self-help', name: 'Self-Help' },
    { id: 'business', name: 'Business' },
    { id: 'history', name: 'History' },
  ]);
  
  const [newBookForm, setNewBookForm] = useState({
    title: '',
    author: '',
    description: '',
    category: '',
    price: '',
    file: null,
    cover: null,
  });

  // Dummy data for the publisher's books and sales
  const publishedBooks = [
    {
      id: 301,
      title: "The Great Adventure",
      category: "Fiction",
      status: "approved",
      published: "Jan 15, 2025",
      sales: 245,
    },
    {
      id: 302,
      title: "Marketing in the Digital Age",
      category: "Business",
      status: "approved",
      published: "Mar 2, 2025",
      sales: 187,
    },
    {
      id: 303,
      title: "The Secret Garden (Audiobook)",
      category: "Fiction",
      status: "pending",
      published: "-",
      sales: 0,
    },
  ];

  // Sales data for chart
  const salesData = [
    { name: 'Jan', sales: 120 },
    { name: 'Feb', sales: 145 },
    { name: 'Mar', sales: 187 },
    { name: 'Apr', sales: 210 },
    { name: 'May', sales: 245 },
  ];

  const handleCreateEvent = () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Event created successfully!");
    }, 1500);
  };

  const handleUploadDialogOpen = () => {
    setUploadDialogOpen(true);
  };
  
  const handleUploadTypeChange = (type: 'ebook' | 'audiobook') => {
    setUploadType(type);
    // Reset the uploaded file when changing types
    setUploadedFile(null);
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setNewBookForm(prev => ({ ...prev, file }));
    }
  };
  
  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCoverImage(file);
      setCoverPreview(URL.createObjectURL(file));
      setNewBookForm(prev => ({ ...prev, cover: file }));
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewBookForm(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleCategoryChange = (value: string) => {
    if (value === "add-new-category") {
      setShowNewCategoryInput(true);
    } else {
      setShowNewCategoryInput(false);
      setNewBookForm(prev => ({
        ...prev,
        category: value
      }));
    }
  };
  
  const handleAddNewCategory = () => {
    if (!newCategoryName.trim()) {
      toast.error("Category name cannot be empty");
      return;
    }
    
    const categoryId = newCategoryName.trim().toLowerCase().replace(/\s+/g, '-');
    
    // Check if category already exists
    if (categories.some(cat => cat.id === categoryId)) {
      toast.error("This category already exists");
      return;
    }
    
    // Add new category
    const newCategory = { id: categoryId, name: newCategoryName.trim() };
    setCategories(prev => [...prev, newCategory]);
    
    // Set it as selected category
    setNewBookForm(prev => ({
      ...prev,
      category: categoryId
    }));
    
    // Reset states
    setNewCategoryName('');
    setShowNewCategoryInput(false);
    toast.success(`New category "${newCategoryName}" added!`);
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Validate form
    if (!newBookForm.title || !newBookForm.author || !newBookForm.category || !newBookForm.price || !newBookForm.file) {
      toast.error("Please fill all required fields");
      setIsLoading(false);
      return;
    }
    
    // Simulate API call to submit the book
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`"${newBookForm.title}" has been submitted for review!`);
      setUploadDialogOpen(false);
      
      // Reset form
      setNewBookForm({
        title: '',
        author: '',
        description: '',
        category: '',
        price: '',
        file: null,
        cover: null,
      });
      setUploadedFile(null);
      setCoverImage(null);
      setCoverPreview(null);
    }, 2000);
  };
  
  const removeFile = () => {
    setUploadedFile(null);
    setNewBookForm(prev => ({ ...prev, file: null }));
  };
  
  const removeCoverImage = () => {
    setCoverImage(null);
    setCoverPreview(null);
    setNewBookForm(prev => ({ ...prev, cover: null }));
  };

  return (
    <AppLayout>
      <div className="container py-8 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-6">Publisher Dashboard</h1>
        
        <Tabs defaultValue="books">
          <TabsList className="mb-6">
            <TabsTrigger value="books">My Books</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>
          
          <TabsContent value="books">
            <div className="flex justify-between mb-6">
              <h2 className="text-xl font-semibold">Published Books</h2>
              <Button className="blue-gradient" onClick={handleUploadDialogOpen}>
                Upload New Book
              </Button>
            </div>
            
            <div className="border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="py-3 px-4 text-left">Title</th>
                      <th className="py-3 px-4 text-left">Category</th>
                      <th className="py-3 px-4 text-left">Status</th>
                      <th className="py-3 px-4 text-left">Published</th>
                      <th className="py-3 px-4 text-right">Sales</th>
                      <th className="py-3 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {publishedBooks.map(book => (
                      <tr key={book.id}>
                        <td className="py-3 px-4">{book.title}</td>
                        <td className="py-3 px-4">{book.category}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            book.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {book.status === 'approved' ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                        <td className="py-3 px-4">{book.published}</td>
                        <td className="py-3 px-4 text-right">{book.sales}</td>
                        <td className="py-3 px-4 text-center">
                          <div className="flex justify-center gap-2">
                            <Button variant="outline" size="sm">
                              Edit
                            </Button>
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Sales
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">432</div>
                  <p className="text-sm text-muted-foreground">
                    +12% from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Revenue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">$3,240</div>
                  <p className="text-sm text-muted-foreground">
                    +8% from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Active Readers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">187</div>
                  <p className="text-sm text-muted-foreground">
                    +23 new readers this month
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Monthly Sales</CardTitle>
                <CardDescription>
                  Book sales over the past 5 months
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={salesData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="sales" fill="#1976D2" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button variant="outline">Download Report</Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="events">
            <div className="flex justify-between mb-6">
              <h2 className="text-xl font-semibold">My Events</h2>
              <Button className="blue-gradient">Create New Event</Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Book Launch: The Great Adventure</CardTitle>
                  <CardDescription>
                    May 25, 2025 at 6:00 PM
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-2">
                    Join us for the virtual launch of "The Great Adventure" with a live Q&A session.
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Registered attendees: 47
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button size="sm">Start Meeting</Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Create a New Event</CardTitle>
                  <CardDescription>
                    Schedule a book reading, launch, or discussion
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="event-title">Event Title</Label>
                    <Input
                      id="event-title"
                      placeholder="Enter event title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-date">Date & Time</Label>
                    <Input
                      id="event-date"
                      type="datetime-local"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-description">Description</Label>
                    <textarea
                      id="event-description"
                      className="w-full p-2 border rounded resize-none"
                      rows={3}
                      placeholder="Enter event description"
                    ></textarea>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full"
                    onClick={handleCreateEvent}
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating..." : "Create Event"}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
        
        {/* Upload New Book Dialog */}
        <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogContent className="sm:max-w-[650px]">
            <DialogHeader>
              <DialogTitle>Upload New Book</DialogTitle>
              <DialogDescription>
                Fill in the details and upload your book file to submit for review
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleFormSubmit}>
              <div className="space-y-4 py-4">
                <div className="flex gap-4 mb-6">
                  <Button
                    type="button"
                    variant={uploadType === 'ebook' ? 'default' : 'outline'}
                    className={uploadType === 'ebook' ? 'blue-gradient' : ''}
                    onClick={() => handleUploadTypeChange('ebook')}
                  >
                    <BookText className="mr-2 h-4 w-4" />
                    E-Book
                  </Button>
                  <Button
                    type="button"
                    variant={uploadType === 'audiobook' ? 'default' : 'outline'}
                    className={uploadType === 'audiobook' ? 'blue-gradient' : ''}
                    onClick={() => handleUploadTypeChange('audiobook')}
                  >
                    <PlayCircle className="mr-2 h-4 w-4" />
                    Audiobook
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="required">Title</Label>
                    <Input 
                      id="title"
                      name="title" 
                      value={newBookForm.title}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="author" className="required">Author</Label>
                    <Input 
                      id="author"
                      name="author" 
                      value={newBookForm.author}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category" className="required">Category</Label>
                    {!showNewCategoryInput ? (
                      <Select 
                        onValueChange={handleCategoryChange}
                        value={newBookForm.category}
                      >
                        <SelectTrigger id="category">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                          ))}
                          <SelectItem value="add-new-category">
                            <div className="flex items-center text-blue-500">
                              <Plus className="mr-2 h-4 w-4" />
                              Add new category
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Enter new category name"
                          value={newCategoryName}
                          onChange={(e) => setNewCategoryName(e.target.value)}
                          className="flex-1"
                        />
                        <Button 
                          type="button" 
                          onClick={handleAddNewCategory} 
                          className="blue-gradient"
                        >
                          Add
                        </Button>
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => setShowNewCategoryInput(false)}
                        >
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price" className="required">Price ($)</Label>
                    <Input 
                      id="price"
                      name="price" 
                      type="number"
                      min="0.99"
                      step="0.01"
                      value={newBookForm.price}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <textarea
                    id="description"
                    name="description"
                    className="w-full p-2 border rounded resize-none"
                    rows={3}
                    value={newBookForm.description}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="book-file" className="required">
                      {uploadType === 'ebook' ? 'Book File (PDF/EPUB)' : 'Audio File (MP3)'}
                    </Label>
                    {!uploadedFile ? (
                      <div className="border-2 border-dashed rounded-lg p-6 text-center">
                        <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground mb-2">
                          {uploadType === 'ebook' 
                            ? 'Upload PDF or EPUB file' 
                            : 'Upload MP3 audio file'}
                        </p>
                        <Input
                          id="book-file"
                          type="file"
                          className="hidden"
                          accept={uploadType === 'ebook' ? ".pdf,.epub" : ".mp3"}
                          onChange={handleFileChange}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => document.getElementById('book-file')?.click()}
                        >
                          Select File
                        </Button>
                      </div>
                    ) : (
                      <div className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            {uploadType === 'ebook' ? (
                              <Book className="h-6 w-6 mr-2" />
                            ) : (
                              <PlayCircle className="h-6 w-6 mr-2" />
                            )}
                            <div>
                              <p className="font-medium text-sm truncate" style={{ maxWidth: "150px" }}>
                                {uploadedFile.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          </div>
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="sm"
                            onClick={removeFile}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="cover-image">Cover Image</Label>
                    {!coverPreview ? (
                      <div className="border-2 border-dashed rounded-lg p-6 text-center">
                        <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Upload book cover image
                        </p>
                        <Input
                          id="cover-image"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handleCoverImageChange}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => document.getElementById('cover-image')?.click()}
                        >
                          Select Image
                        </Button>
                      </div>
                    ) : (
                      <div className="border rounded-lg overflow-hidden">
                        <div className="relative">
                          <img 
                            src={coverPreview}
                            alt="Cover preview"
                            className="w-full h-40 object-cover"
                          />
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="sm"
                            className="absolute top-1 right-1 bg-black/50 hover:bg-black/70 text-white rounded-full p-1"
                            onClick={removeCoverImage}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setUploadDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="blue-gradient"
                  disabled={isLoading}
                >
                  {isLoading ? "Submitting..." : "Submit for Review"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default PublisherDashboard;
