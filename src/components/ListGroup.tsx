import { useState } from "react";

interface ListGroupProps {
    items: string[];
    title: string;
    onItemClick: (item: string) => void;
}


function ListGroup({ items, title, onItemClick }: ListGroupProps) {
    const [selectedIndex, setSelectedIndex] = useState(-1)


    return (
        <>
            <h2>{title}</h2>
            {items.length === 0 && <p>No items available</p>}
            <ul className="list-group">
                {items.map((item, index) => <li className={selectedIndex === index ? 'list-group-item active' : 'list-group-item'}
                    key={item} onClick={() => { setSelectedIndex(index); onItemClick(item) }}> {item} </li>)}
            </ul>
        </>
    );
}
export default ListGroup;