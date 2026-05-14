import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Table, TableHead, TableHeader, TableRow, TableCell, TableBody } from '@/components/ui/table';
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
export default function InvoiceForm() {
  const [client, setClient] = useState("");
  const [date, setDate] = useState(""); 
  const [logo, setLogo] = useState(null);
  const { theme, setTheme } = useTheme();
  const [items, setItems] = useState([
    {
      id: 1,
      description: "",
      quantity: 1,
      rate: 0,
      amount: 0,
    }
  ])
  const addItem = () => {
    setItems([...items, {
      id: items.length + 1,
      description: "",
      quantity: 1,
      rate: 0,
      amount: 0,
    }])
  }
  const DeleteItem = (id) => {
    setItems(items.filter(item => item.id !== id))
  }
  const UpdateItem = (id, field, value) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    }))
  }
  const calculateAmount = (quantity, rate) => {
    return quantity * rate;
  }
  return (
    
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Invoice Form</h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="p-4 border rounded-lg">FORM AREA
          <input
            className="w-full border rounded-md p-2"
            type="text"
            placeholder="client"
            value={client}
            onChange={(e) => setClient(e.target.value)}
          />
          <input 
            className = "w-full border rounded-md p-2 mt-4"
            type="date"
            value={date}
            onChange= {(e) => setDate(e.target.value)}
          />
          <input 
            className = "w-full border rounded-md p-2 mt-4"
            type = "file"
             onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;

              const reader = new FileReader();

              reader.onloadend = () => {
                setLogo(reader.result);
              };

              reader.readAsDataURL(file);
            }}
          />
          <div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell>Description</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Rate</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>
                    <Button onClick={addItem}>Add Item</Button>
                  </TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <input
                        className="w-full border rounded-md p-2"
                        type="text"
                        placeholder="Description"
                        value={item.description}
                        onChange={(e) => UpdateItem(item.id, "description", e.target.value)}
                      />
                    </TableCell>
                    <TableCell>
                      <input
                        className="w-full border rounded-md p-2"
                        type="number"
                        placeholder="Quantity"
                        value={item.quantity}
                        onChange={(e) => UpdateItem(item.id, "quantity", parseInt(e.target.value) || 0)}
                      />
                    </TableCell>
                    <TableCell>
                      <input
                        className="w-full border rounded-md p-2"
                        type="number"
                        placeholder="Rate"
                        value={item.rate}
                        onChange={(e) => UpdateItem(item.id, "rate", parseFloat(e.target.value) || 0)}
                      />
                    </TableCell>
                    <TableCell>
                      {calculateAmount(item.quantity, item.rate).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="destructive"
                        onClick={() => DeleteItem(item.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
        <div className="p-4 border rounded-lg">PREVIEW AREA
          <p className="border rounded-md p-2 ">client={client}</p>
          <p className="border rounded-md p-2 mt-4">date={date}</p>
          {logo && (
            <img
              src={logo}
              alt="logo"
              className="w-24 h-24 object-contain border rounded-md"
            />
          )}
        </div>
      </div>
      <div className="bg-white text-black dark:bg-slate-900 dark:text-white">
        Hello
      </div>
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="px-4 py-2 border rounded"
      >
        Toggle Theme
      </button>
      
    </div>
  );
}
