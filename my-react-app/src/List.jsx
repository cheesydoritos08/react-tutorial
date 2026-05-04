
function List(props){

    const itemList = props.items

    const listItems = itemList.map(item => <li key = {item.id}>
                                            {item.name}: &nbsp; 
                                            <b>{item.calories} calories</b></li>);

   return(<>
          <h3 className="list-category">{props.category}</h3>
          <ol className="list-items">{listItems}</ol>
          </>);
}

export default List