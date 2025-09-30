import './App.css'
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import Modal  from './components/modal'

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Book, EllipsisIcon } from 'lucide-react'


const testData = [
  {
    id: 1,
    title: "lvieve dfsf gver",
    author: "gerodfd dfwfd", 
  },
  {
    id: 2,
    title: "fdierrr fasdf",
    author: "fderrr dfae",
  },
  {
    id: 3,
    title: "sdfadfa  sdf afa ff sfdfdfadfdf",
    author: "fderrr dfae sdfasfewfafds",
  }
]

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="m-full flex justify-center h-screen bg-gray-100">
      <Modal open={modalOpen} onOpenChange={setModalOpen} />
      <div className="m-3/4 p-8 bg-white">
        <div className="flex justify-between pb-8">
          <h1 className="text-2xl">Book</h1>
          <Button onClick={() => setModalOpen(true)}>Add Book</Button>
        </div>
        <Table className="text-left">
          <TableCaption>A list of books</TableCaption>
          <TableHeader>
            <TableRow>
             <TableHead className="w-[100px]">Id</TableHead>
             <TableHead>Title</TableHead>
             <TableHead>Author</TableHead>
             <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            { testData.map((book) => (
              <TableRow key={book.id}>
                <TableCell className="font-medium">{book.id}</TableCell>
                <TableCell>{book.title}</TableCell>
                <TableCell>{book.author}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <EllipsisIcon />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setModalOpen(true)}>
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default App
