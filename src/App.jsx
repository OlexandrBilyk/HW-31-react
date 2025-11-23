import ContactsList from "./components/ContactsList"
import AddContact from "./components/AddContact"
import FilterContacts from "./components/FilterContacts"

export default function App() {
    return (
        <>
            <AddContact></AddContact>
            <FilterContacts></FilterContacts>
            <ContactsList></ContactsList>
        </>
    )
}