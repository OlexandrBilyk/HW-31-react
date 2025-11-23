import { filterContacts } from "../redux/contacts/contactSlice";
import { useDispatch } from "react-redux";
import { useState } from "react";

export default function FilterContacts() {
    const dispatch = useDispatch()
    const [value, setValue] = useState('')

    const onSubmit = function (e) {
        e.preventDefault()

        dispatch(filterContacts({ name: value }))
        setValue('')
    }

    return (
        <form onSubmit={onSubmit}>
            <input type="text" value={value} placeholder="name" onChange={(e) => setValue(e.target.value)} />
            <button type="submit">шукати</button>
        </form>
    )
}