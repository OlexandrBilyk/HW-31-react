import { addContact } from "../redux/contacts/contactSlice";
import { useDispatch } from "react-redux";
import { useState } from "react";

export default function AddContact() {
    const dispatch = useDispatch()
    const [valueName, setValueName] = useState('')
    const [valueNumber, setValueNumber] = useState('')

    const onSubmit = function (e) {
        e.preventDefault()

        dispatch(addContact({ name: valueName, number: valueNumber }))
        setValueName('')
        setValueNumber('')
    }

    return (
        <form onSubmit={onSubmit}>
            <input type="text" value={valueName} placeholder="name" onChange={(e) => setValueName(e.target.value)} />
            <input type="text" value={valueNumber} placeholder="number" onChange={(e) => setValueNumber(e.target.value)} />
            <button type="submit">Додати</button>
        </form>
    )
}