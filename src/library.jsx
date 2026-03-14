import Book from './book'
export default function Library({books}){
    return(
        <div>
            <h2>My national Cultural Library</h2>
            <p>Book collection: {books.length}</p>
            <p>Address: </p>

            <ul>
                {
                    books.map(book => <Book></Book>)
                }
            </ul>
        </div>
    )
}