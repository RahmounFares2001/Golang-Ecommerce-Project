"use client";

import * as React from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/globalRedux/store";
import { setUi } from "@/app/globalRedux/features/ui/uiSlice";

interface Column {
  id: "name" | "status" | "category" | "stock" | "action";
  label: string;
  minWidth?: number;
  align?: "right";
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  { id: "name", label: "Name", minWidth: 170 },
  { id: "status", label: "Status", minWidth: 100 },
  {
    id: "category",
    label: "category",
    minWidth: 170,
    align: "right",
    format: (value: number) => value.toLocaleString("en-US"),
  },
  {
    id: "stock",
    label: "Stock",
    minWidth: 170,
    align: "right",
    format: (value: number) => value.toLocaleString("en-US"),
  },
  {
    id: "action",
    label: "Action",
    minWidth: 170,
    align: "right",
  },
];

interface Data {
  name: string;
  status: string;
  category: number;
  stock: number;
  action: number;
}

function createData(
  name: string,
  status: string,
  category: number,
  stock: number
): Data {
  const action = category / stock;
  return { name, status, category, stock, action };
}

const rows = [
  createData("India", "Active", 1324171354, 3287263),
  createData("China", "Inactive", 1403500365, 9596961),
  createData("Italy", "Active", 60483973, 301340),
  createData("United States", "Inactive", 327167434, 9833520),
  createData("Canada", "Active", 37602103, 9984670),
  createData("Australia", "Active", 25475400, 7692024),
  createData("Germany", "Inactive", 83019200, 357578),
  createData("Ireland", "Active", 4857000, 70273),
  createData("Mexico", "Inactive", 126577691, 1972550),
  createData("Japan", "Active", 126317000, 377973),
  createData("France", "Inactive", 67022000, 640679),
  createData("United Kingdom", "Active", 67545757, 242495),
  createData("Russia", "Inactive", 146793744, 17098246),
  createData("Nigeria", "Active", 200962417, 923768),
  createData("Brazil", "Inactive", 210147125, 8515767),
];

interface ParamsInterface {
    searchQuery: string
}
export default function StockTable({searchQuery}: ParamsInterface) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };


  // show edit stock
  const dispatch = useDispatch();
  const showAdminEditStock = useSelector((state: RootState)=> state.ui.showAdminEditStock);

  // product id on url
  const [productQuery, setProductQuery] = React.useState('');

  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  // handle edit
  const handleEdit = (id: string) => {
    setProductQuery(id);

    const params = new URLSearchParams(searchParams);
    if (id) {
      params.set('q', id);
    } else {
      params.delete('q', id)
    }
    replace(`${pathname}?${params.toString()}`);

    dispatch(setUi({key: 'showAdminEditStock', value: true}));
  };

  React.useEffect(()=> {
    if(!showAdminEditStock){
      replace(pathname);
    }
  }, [showAdminEditStock, pathname, replace]);


  return (
    <Paper sx={{ width: "100%", overflow: "hidden"}}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={row.name}>
                    {columns.map((column) => {
                      const value = row[column.id as keyof Data];
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {column.id === "action" ? (
                            <button
                              className="bg-yellow-600 px-5 py-1 rounded-sm
                                hover:shadow-md shadow-gray-400"
                              onClick={() => handleEdit(row.name)}
                            >
                              Edit
                            </button>
                          ) : column.format && typeof value === "number" ? (
                            column.format(value)
                          ) : (
                            value
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}