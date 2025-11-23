import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";

export const contactSlice = createSlice({
    name: 'contactSlice',
    initialState: {
        contacts: [],
        filter: ''
    },
    reducers: {
        addContact: (state, action) => {
            const contacts = state.contacts

            const newContact = {
                id: nanoid(),
                ...action.payload
            }

            contacts.push(newContact)
        },

        delContact: (state, action) => {
            const { id } = action.payload

            state.contacts = state.contacts.filter((el) => el.id !== id)
        },

        filterContacts: (state, action) => {
            const { name } = action.payload

            state.filter = name
        }


    }
})


export const { addContact, delContact, filterContacts } = contactSlice.actions

const contactReducer = contactSlice.reducer
export default contactReducer