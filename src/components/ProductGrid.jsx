import PropTypes from "prop-types"
import { ProductDetail } from "./ProductDetail"

export const ProductGrid = ( {handlerProductSelected, handlerRemove, products} ) => { 

    return(
        <>
            <table className="table table-hover table-striped">
                <thead>
                    <tr>
                        <th>name</th>
                        <th>description</th>
                        <th>price</th>
                        <th>update</th>
                        <th>Remove</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map( product => {
                        return (
                            <ProductDetail key={product.name} product={product} handlerRemove={handlerRemove}
                            handlerProductSelected={handlerProductSelected} />
                        )
                    })}
                </tbody>
            </table>
        </>
    )
}

ProductGrid.propTypes = {
    products: PropTypes.array.isRequired,
    handlerRemove: PropTypes.func.isRequired,
    handlerProductSelected: PropTypes.func.isRequired,
}