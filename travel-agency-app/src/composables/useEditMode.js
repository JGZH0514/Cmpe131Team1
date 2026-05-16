import { ref, computed } from 'vue'

const editingBooking = ref(null)

export function useEditMode() {
  const isEditMode = computed(() => editingBooking.value !== null)
  const editBookingId = computed(() => editingBooking.value?.bookingId ?? null)

  function startEdit(booking) {
    editingBooking.value = booking
  }

  function clearEdit() {
    editingBooking.value = null
  }

  function deriveSearchParams(booking) {
    const flights = booking.flightReservations ?? []
    return {
      origin: flights[0]?.Origin_Airport_Code ?? '',
      destination: flights[0]?.Destination_Airport_Code ?? '',
      fromDate: booking.startDate ?? '',
      toDate: booking.endDate ?? '',
      tripType: flights.length >= 2 ? 'ROUNDTRIP' : 'ONEWAY',
      adults: 1,
      children: 0,
    }
  }

  return { isEditMode, editBookingId, editingBooking, startEdit, clearEdit, deriveSearchParams }
}