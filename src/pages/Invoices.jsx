import { useState, useRef } from "react";
import { Plus, Trash2, Download, Image as ImageIcon, Loader2, Eye } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

// Import your data
import { invoices as initialInvoices } from "../data/invoices"; 

import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Invoices() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [isAdding, setIsAdding] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [selectedInvoiceDetails, setSelectedInvoiceDetails] = useState(null);
  const fileInputRef = useRef(null);
  const printRef = useRef(null);

  // --- Generator State ---
  const [logo, setLogo] = useState(null);
  const [items, setItems] = useState([{ id: 1, desc: "", qty: 1, rate: 0 }]);
  const [formDetails, setFormDetails] = useState({
    clientName: "",
    date: new Date().toISOString().split('T')[0],
    taxRate: 0,
    discount: 0,
  });

  const subtotal = items.reduce((acc, item) => acc + (item.qty * item.rate), 0);
  const taxAmount = subtotal * (Number(formDetails.taxRate) / 100);
  const total = subtotal + taxAmount - Number(formDetails.discount);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) setLogo(URL.createObjectURL(file));
  };

  const addItem = () => setItems([...items, { id: Date.now(), desc: "", qty: 1, rate: 0 }]);
  const removeItem = (id) => setItems(items.filter(item => item.id !== id));
  
  const updateItem = (id, field, val) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: val } : item));
  };

  const handleSaveInvoice = () => {
    const newInv = {
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      client: formDetails.clientName || "New Client",
      amount: total,
      date: formDetails.date,
      status: "Pending",
      details: {
        taxRate: formDetails.taxRate,
        discount: formDetails.discount,
        items: items
      }
    };
    setInvoices([newInv, ...invoices]);
    setIsAdding(false);
    setItems([{ id: 1, desc: "", qty: 1, rate: 0 }]);
    setLogo(null);
    setFormDetails({
        clientName: "",
        date: new Date().toISOString().split('T')[0],
        taxRate: 0,
        discount: 0,
    });
  };

  const handleStatusChange = (id, newStatus) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, status: newStatus } : inv
    ));
  };

  // PDF Download Logic
  const handleDownloadPDF = async (invoice) => {
    setIsDownloading(true);
    const element = printRef.current;
    
    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${invoice.id}-${invoice.client}.pdf`);
    } catch (error) {
      console.error("Download failed", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-muted-foreground mt-2">Managing {invoices.length} active records</p>
        </div>
        
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 h-12 px-8 rounded-xl font-bold shadow-lg">
              <Plus className="mr-2 h-5 w-5" /> Create Invoice
            </Button>
          </DialogTrigger>
          
          <DialogContent className="sm:max-w-[900px] w-full max-h-[90vh] overflow-y-auto p-0 border-none shadow-2xl rounded-[2rem]">
            <div className="bg-white p-8 lg:p-12">
              <div className="space-y-8">
                
                {/* Invoice Generator UI */}
                <div className="flex justify-between items-start border-b border-slate-100 pb-8">
                  <div 
                    className="w-48 h-28 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-all bg-slate-50/50"
                    onClick={() => fileInputRef.current.click()}
                  >
                    {logo ? (
                      <img src={logo} alt="Logo" className="w-full h-full object-contain p-3" />
                    ) : (
                      <div className="text-center">
                        <ImageIcon className="h-6 w-6 text-slate-300 mx-auto mb-2" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Logo</span>
                      </div>
                    )}
                    <input type="file" ref={fileInputRef} className="hidden" onChange={handleLogoUpload} />
                  </div>
                  
                  <div className="text-right">
                    <h2 className="text-5xl font-bold text-slate-900 uppercase tracking-tight">Invoice</h2>
                    <div className="mt-4 flex flex-col items-end gap-2">
                      <Label className="text-slate-400 uppercase text-xs font-bold tracking-wide">Billing Date</Label>
                      <Input type="date" className="w-44 bg-slate-50 border-none text-base font-bold h-10 rounded-lg" value={formDetails.date} onChange={(e) => setFormDetails({...formDetails, date: e.target.value})} />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-slate-400 font-bold uppercase text-xs tracking-wide px-1">Bill To</Label>
                  <Input 
                    placeholder="Client Name" 
                    className="text-lg py-6 border-slate-100 bg-slate-50/30 rounded-xl px-4 focus:ring-4 focus:ring-blue-50 transition-all"
                    value={formDetails.clientName}
                    onChange={(e) => setFormDetails({...formDetails, clientName: e.target.value})}
                  />
                </div>

                <div className="rounded-xl border border-slate-100 overflow-hidden shadow-sm">
                  <Table>
                    <TableHeader className="bg-slate-400">
                      <TableRow className="hover:bg-slate-400 border-none h-14">
                        <TableHead className="text-white text-xs uppercase font-bold px-8">Description</TableHead>
                        <TableHead className="text-white text-xs uppercase font-bold w-20 text-right">Qty</TableHead>
                        <TableHead className="text-white text-xs uppercase font-bold w-32 text-right">Rate</TableHead>
                        <TableHead className="text-white text-xs uppercase font-bold w-32 text-right px-8">Total</TableHead>
                        <TableHead className="w-12"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {items.map((item) => (
                        <TableRow key={item.id} className="h-16 border-slate-50">
                          <TableCell className="px-8">
                            <Input className="border-none shadow-none p-0 text-base font-medium bg-transparent focus-visible:ring-0" value={item.desc} onChange={(e) => updateItem(item.id, 'desc', e.target.value)} placeholder="Service description..." />
                          </TableCell>
                          <TableCell><Input type="number" className="text-right border-none text-base font-bold" value={item.qty} onChange={(e) => updateItem(item.id, 'qty', parseFloat(e.target.value) || 0)} /></TableCell>
                          <TableCell><Input type="number" className="text-right border-none text-base font-bold" value={item.rate} onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)} /></TableCell>
                          <TableCell className="text-right font-bold text-slate-900 text-base px-8">${(item.qty * item.rate).toFixed(2)}</TableCell>
                          <TableCell><Button variant="ghost" onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-red-500"><Trash2 className="h-4 w-4" /></Button></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex justify-between items-start">
                  <Button variant="outline" onClick={addItem} className="rounded-lg border-slate-200 font-bold px-5 py-5 hover:bg-slate-50">
                    <Plus className="h-4 w-4 mr-2" /> Add Item
                  </Button>

                  <div className="w-80 space-y-3 bg-slate-400 text-white p-8 rounded-xl shadow-xl">
                    <div className="flex justify-between opacity-60 font-bold text-sm"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between items-center text-sm"><span className="opacity-60 font-bold">Tax %</span><Input type="number" className="w-16 bg-white/10 border-none text-right font-bold h-8 text-xs" value={formDetails.taxRate} onChange={(e) => setFormDetails({...formDetails, taxRate: e.target.value})} /></div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-4 text-sm"><span className="opacity-60 font-bold">Discount $</span><Input type="number" className="w-16 bg-white/10 border-none text-right font-bold h-8 text-xs" value={formDetails.discount} onChange={(e) => setFormDetails({...formDetails, discount: e.target.value})} /></div>
                    <div className="flex justify-between items-end pt-2">
                      <span className="text-xs uppercase font-bold tracking-wider opacity-40">Final Amount</span>
                      <span className="text-3xl font-bold text-white">${total.toFixed(2)}</span>
                    </div>
                    <Button className="w-full mt-6 bg-slate-500 hover:bg-blue-400 text-white h-12 rounded-lg text-base font-bold" onClick={handleSaveInvoice}>Complete Invoice</Button>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Main Table View */}
      <Card className="border-none shadow-xl shadow-slate-100 rounded-2xl overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50 border-b border-slate-100">
            <TableRow className="h-16">
              <TableHead className="px-8 font-bold text-slate-400 uppercase text-xs tracking-wide">ID</TableHead>
              <TableHead className="font-bold text-slate-400 uppercase text-xs tracking-wide">Client</TableHead>
              <TableHead className="font-bold text-slate-400 uppercase text-xs tracking-wide">Date</TableHead>
              <TableHead className="text-right font-bold text-slate-400 uppercase text-xs tracking-wide">Total</TableHead>
              <TableHead className="text-center font-bold text-slate-400 uppercase text-xs tracking-wide">Status</TableHead>
              <TableHead className="px-8"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id} className="h-20 group hover:bg-slate-50/30 transition-all border-slate-50">
                <TableCell className="px-8 font-bold text-blue-600">{inv.id}</TableCell>
                <TableCell className="font-semibold text-slate-800">{inv.client}</TableCell>
                <TableCell className="text-slate-400 font-medium">{inv.date}</TableCell>
                <TableCell className="text-right font-bold text-slate-900">${inv.amount.toFixed(2)}</TableCell>
                <TableCell className="text-center">
                  <Select value={inv.status} onValueChange={(value) => handleStatusChange(inv.id, value)}>
                    <SelectTrigger className="w-28 h-8 text-xs rounded-lg border-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">
                        <Badge className="bg-amber-100 text-amber-700 border-none font-bold text-xs">Pending</Badge>
                      </SelectItem>
                      <SelectItem value="Paid">
                        <Badge className="bg-emerald-100 text-emerald-700 border-none font-bold text-xs">Paid</Badge>
                      </SelectItem>
                      <SelectItem value="Overdue">
                        <Badge className="bg-red-100 text-red-700 border-none font-bold text-xs">Overdue</Badge>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="px-8 text-right">
                  <div className="flex justify-end gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                          onClick={() => setSelectedInvoiceDetails(inv)}
                        >
                          <Eye className="h-5 w-5 text-slate-400" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px]">
                        <DialogHeader>
                          <DialogTitle>Invoice Details - {selectedInvoiceDetails?.id}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Invoice ID</p>
                              <p className="text-lg font-bold text-slate-900 mt-1">{selectedInvoiceDetails?.id}</p>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Date</p>
                              <p className="text-lg font-bold text-slate-900 mt-1">{selectedInvoiceDetails?.date}</p>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Client</p>
                              <p className="text-lg font-bold text-slate-900 mt-1">{selectedInvoiceDetails?.client}</p>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Status</p>
                              <Badge className={`mt-1 font-bold text-xs border-none ${
                                selectedInvoiceDetails?.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 
                                selectedInvoiceDetails?.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                              }`}>
                                {selectedInvoiceDetails?.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="border-t pt-6">
                            <p className="text-lg font-bold text-slate-900 mb-4">Invoice Amount</p>
                            <div className="bg-slate-900 text-white p-8 rounded-lg">
                              <p className="text-xs uppercase opacity-60 font-bold tracking-wide mb-2">Total Amount Due</p>
                              <p className="text-4xl font-bold text-blue-400">${selectedInvoiceDetails?.amount.toFixed(2)}</p>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                      onClick={() => handleDownloadPDF(inv)}
                      disabled={isDownloading}
                    >
                      {isDownloading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5 text-slate-400" />}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* HIDDEN PRINT TEMPLATE (Invisible on screen) */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        <div ref={printRef} style={{ width: "800px", padding: "60px", background: "white", color: "#000" }}>
           <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "50px" }}>
              <h1 style={{ fontSize: "50px", fontWeight: "900", textTransform: "uppercase" }}>Invoice</h1>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontWeight: "bold", fontSize: "20px" }}>#{invoices[0]?.id}</p>
                <p>{invoices[0]?.date}</p>
              </div>
           </div>
           <div style={{ marginBottom: "40px" }}>
              <h3 style={{ fontSize: "12px", textTransform: "uppercase", color: "#666" }}>Bill To:</h3>
              <p style={{ fontSize: "24px", fontWeight: "bold" }}>{invoices[0]?.client}</p>
           </div>
           <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid black", textAlign: "left" }}>
                  <th style={{ padding: "10px 0" }}>Description</th>
                  <th style={{ textAlign: "right" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "20px 0", fontSize: "18px" }}>General Services / Project Work</td>
                  <td style={{ textAlign: "right", fontWeight: "bold" }}>${invoices[0]?.amount.toFixed(2)}</td>
                </tr>
              </tbody>
           </table>
           <div style={{ marginTop: "50px", textAlign: "right" }}>
              <div style={{ background: "#000", color: "#fff", padding: "30px", borderRadius: "15px", display: "inline-block", minWidth: "250px" }}>
                <p style={{ fontSize: "10px", textTransform: "uppercase", opacity: 0.6 }}>Amount Due</p>
                <p style={{ fontSize: "32px", fontWeight: "900" }}>${invoices[0]?.amount.toFixed(2)}</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}