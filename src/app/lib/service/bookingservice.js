import bookingrepository from "../repository/bookingrepository"
import confirmationHtml from "../utils/confimrationhtml";
import { sendEmail } from "../utils/gmailconfirmation";

const bookingservice = new bookingrepository()
export async function createNewBookingService(data) {
    try {
        const booking = await bookingservice.create(data)
        await sendEmail("serviceairplane@gmail.com","New Booking Request: Please Confirm or Reject",confirmationHtml);
        return "email is sent"
    } catch (error) {
        console.log(error,"this is from the service layer of the booking")
        throw error
    }
}

export async function updateBookingStatus(data) {
    try {
        const {querydata,...updatevalues}= data
        const query = querydata
        const updatedvalue = updatevalues
        const updateBooking = await bookingservice.update(query,updatedvalue)
        return updateBooking
    } catch (error) {
        throw error
    }
}