# AI-Receptionist (CLI Practice Prototype)

A terminal-based chat prototype built in **Node.js** (`readline`) to practice patient intake and appointment scheduling workflows for a hospital AI receptionist before integrating a database or voice layer.

## Features Implemented
- **In-Memory Data Store:** Manages 25 sample doctors across 10 specialties (`Cardiology`, `Dermatology`, `General Medicine`, `Pediatrics`, `Orthopedics`, `Neurology`, `ENT`, `Ophthalmology`, `Gynecology`, and `Pulmonology`).
- **Specialty-First Booking Flow:** Lists all 10 specialties first, lets the patient choose a specialty, shows doctors under that specialty, and displays available time slots for the selected date.
- **Date Parsing (`DD/MM/YYYY`):** Supports `"today"`, `"tomorrow"`, `"day after tomorrow"`, or explicit `DD/MM/YYYY` dates.
- **Age Validation (`18+`):** Blocks appointment booking if the entered patient age is under 18.
- **Reschedule & Cancel:** Updates or cancels existing appointments by Appointment ID (`APT-1001`, etc.) and frees up cancelled slots.
- **Emergency Escalation:** Flags urgent/emergency keywords and directs the user to emergency care/front-desk staff.
- **Admin Schedule Commands:**
  - `/specialties` — List specialties and assigned doctors
  - `/doctors` — View doctors, default slots, unavailable dates, and blocked slots
  - `/add-doctor` — Add a new doctor to the in-memory list
  - `/set-unavailable` — Mark a doctor unavailable for a full day or block a specific slot
  - `/add-slot` — Add an extra slot for a specific date
  - `/appointments` — View all appointments booked in the current session
  - `/exit` — Exit the CLI session

## How to Run
```bash
node receptionist.js
