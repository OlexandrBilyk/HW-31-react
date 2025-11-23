import { useDispatch } from "react-redux"
import { delContact } from "../redux/contacts/contactSlice"

export default function ContactsItem({ name, number, id }) {
    const dispatch = useDispatch()

    return (
        <li key={id}>
            {name}: {number} <button onClick={() => dispatch(delContact({ id: id }))}>Delete</button>
        </li>
    )
}