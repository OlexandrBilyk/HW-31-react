import { useSelector } from "react-redux"
import ContactsItem from "./ContactsItem"

export default function ContactsList() {
    const contacts = useSelector((state) => state.contacts.contacts)
    const filter = useSelector((state) => state.contacts.filter)

    const filteredContacts = contacts.filter((el) =>
        el.name.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <ul>
            {filteredContacts.length > 0 &&
                filteredContacts.map((el) => (
                    <ContactsItem key={el.id} id={el.id} name={el.name} number={el.number} />
                ))
            }
        </ul>
    )
}
