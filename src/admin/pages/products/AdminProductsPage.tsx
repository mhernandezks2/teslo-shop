import { AdminTitle } from "@/admin/components/AdminTitle";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { Button } from "@/components/ui/button";
import { TableHeader, TableRow, TableHead, TableBody, TableCell, Table } from "@/components/ui/table";
import { currencyFormatter } from "@/lib/currency-formatter";
import { useProducts } from "@/shop/hooks/useProducts";
import { Pencil, Plus } from "lucide-react";
import { Link } from "react-router";

export const AdminProductsPage = () => {

    const { data } = useProducts();

    return (
        <>

            <div className="flex items-center justify-between">
                <AdminTitle 
                    title="Products Management" 
                    subtitle="Manage your products, categories, and inventory." 
                />
                <div className="flex justify-end mb-10 gap-4">
                    <Link to="/admin/products/new">
                        <Button>
                            <Plus className="mr-2" /> Add New Product
                        </Button>
                    </Link>
                </div>
            </div>
            
            <Table className="bg-white p-10 shadow-xs border-gray-200 mb-10 rounded-lg">
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px] text-center">ID</TableHead>
                        <TableHead>Image</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Inventory</TableHead>
                        <TableHead>Sizes</TableHead>
                        <TableHead className="text-center">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        data?.products.map((product, index) => (
                            <TableRow key={product.id}>
                                <TableCell className="font-medium text-center">{index + 1}</TableCell>
                                <TableCell>
                                    <img 
                                        src={product.images[0]} 
                                        alt="Product Image" 
                                        className="w-10 h-10 object-cover rounded-md" 
                                    />
                                </TableCell>
                                <TableCell>
                                    <Link to={`/admin/products/${product.id}`}>
                                        {product.title}
                                    </Link>
                                </TableCell>
                                <TableCell>{currencyFormatter(product.price)}</TableCell>
                                <TableCell>{product.gender}</TableCell>
                                <TableCell>{product.stock}</TableCell>
                                <TableCell>{product.sizes.join(", ")}</TableCell>
                                <TableCell className="text-center items-center flex justify-center">
                                    <Link to={`/admin/products/${product.id}`} className="text-orange-500 hover:underline mr-4"><Pencil size={16} /></Link>
                                </TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>

            <CustomPagination totalPages={data?.pages || 0} />
        </>
    );
};
