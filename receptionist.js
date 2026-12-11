const readline = require("readline");

// ==========================================
// 1. IN-MEMORY DATA STORE (10 Specialties, 2-3 Doctors Each)
// ==========================================
const doctors = [
  // 1. Cardiology (3 doctors)
  { id: "DOC-1", name: "Dr. Arjun Kumar", specialty: "Cardiology", defaultSlots: ["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-2", name: "Dr. Kavitha Sundaram", specialty: "Cardiology", defaultSlots: ["10:00 AM", "12:00 PM", "03:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-3", name: "Dr. Rajesh Menon", specialty: "Cardiology", defaultSlots: ["09:00 AM", "01:00 PM", "05:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 2. Dermatology (2 doctors)
  { id: "DOC-4", name: "Dr. Priya Nair", specialty: "Dermatology", defaultSlots: ["10:00 AM", "12:00 PM", "03:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-5", name: "Dr. Ananya Krishnan", specialty: "Dermatology", defaultSlots: ["11:30 AM", "02:00 PM", "04:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 3. General Medicine (3 doctors)
  { id: "DOC-6", name: "Dr. Vikram Rao", specialty: "General Medicine", defaultSlots: ["09:00 AM", "10:30 AM", "01:30 PM", "04:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-7", name: "Dr. Deepa Natarajan", specialty: "General Medicine", defaultSlots: ["09:30 AM", "12:30 PM", "03:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-8", name: "Dr. Suresh Babu", specialty: "General Medicine", defaultSlots: ["10:00 AM", "02:00 PM", "05:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 4. Pediatrics (2 doctors)
  { id: "DOC-9", name: "Dr. Meera Shah", specialty: "Pediatrics", defaultSlots: ["09:30 AM", "11:30 AM", "04:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-10", name: "Dr. Karthik Subramanian", specialty: "Pediatrics", defaultSlots: ["10:30 AM", "02:30 PM", "05:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 5. Orthopedics (3 doctors)
  { id: "DOC-11", name: "Dr. Rohit Verma", specialty: "Orthopedics", defaultSlots: ["09:00 AM", "11:00 AM", "03:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-12", name: "Dr. Nandini Iyer", specialty: "Orthopedics", defaultSlots: ["10:00 AM", "01:00 PM", "04:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-13", name: "Dr. Harish Gowda", specialty: "Orthopedics", defaultSlots: ["11:30 AM", "02:30 PM", "05:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 6. Neurology (2 doctors)
  { id: "DOC-14", name: "Dr. Sneha Kulkarni", specialty: "Neurology", defaultSlots: ["10:00 AM", "01:30 PM", "03:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-15", name: "Dr. Praveen Pillai", specialty: "Neurology", defaultSlots: ["09:30 AM", "12:00 PM", "04:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 7. ENT (2 doctors)
  { id: "DOC-16", name: "Dr. Divya Menon", specialty: "ENT", defaultSlots: ["09:00 AM", "11:30 AM", "03:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-17", name: "Dr. Arunachalam R", specialty: "ENT", defaultSlots: ["10:30 AM", "02:00 PM", "04:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 8. Ophthalmology (3 doctors)
  { id: "DOC-18", name: "Dr. Lavanya Reddy", specialty: "Ophthalmology", defaultSlots: ["09:30 AM", "11:00 AM", "02:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-19", name: "Dr. Siddharth Jain", specialty: "Ophthalmology", defaultSlots: ["10:00 AM", "01:00 PM", "04:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-20", name: "Dr. Revathi S", specialty: "Ophthalmology", defaultSlots: ["11:30 AM", "03:30 PM", "05:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 9. Gynecology (3 doctors)
  { id: "DOC-21", name: "Dr. Mahalakshmi V", specialty: "Gynecology", defaultSlots: ["09:30 AM", "11:30 AM", "03:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-22", name: "Dr. Pooja Deshmukh", specialty: "Gynecology", defaultSlots: ["10:00 AM", "01:00 PM", "04:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-23", name: "Dr. Gayathri Mohan", specialty: "Gynecology", defaultSlots: ["11:00 AM", "02:30 PM", "05:00 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },

  // 10. Pulmonology (2 doctors)
  { id: "DOC-24", name: "Dr. Manish Tiwari", specialty: "Pulmonology", defaultSlots: ["09:00 AM", "12:00 PM", "03:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
  { id: "DOC-25", name: "Dr. Shalini Joseph", specialty: "Pulmonology", defaultSlots: ["10:30 AM", "02:00 PM", "04:30 PM"], unavailableDates: [], blockedSlots: {}, extraSlots: {} },
];

const appointments = [];
let appointmentCounter = 1001;

let state = {
  flow: null,
  step: null,
  date: null,
  selectedSpecialty: null,
  specialtyDoctors: [],
  doctorId: null,
  availableSlots: [],
  slot: null,
  patientName: null,
  patientAge: null,
  targetAppointmentId: null,
};

// ==========================================
// 2. DATE (DD/MM/YYYY) & SLOT HELPERS
// ==========================================
function formatDateDDMMYYYY(dateObj) {
  const dd = String(dateObj.getDate()).padStart(2, "0");
  const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
  const yyyy = dateObj.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function isValidDDMMYYYY(ddmmyyyy) {
  const match = ddmmyyyy.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return false;

  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const year = parseInt(match[3], 10);

  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const check = new Date(year, month - 1, day);
  return (
    check.getFullYear() === year &&
    check.getMonth() === month - 1 &&
    check.getDate() === day
  );
}

function parseDateFromText(text) {
  const lower = text.toLowerCase();
  const now = new Date();

  if (lower.includes("day after tomorrow")) {
    const d = new Date(now);
    d.setDate(now.getDate() + 2);
    return formatDateDDMMYYYY(d);
  }
  if (lower.includes("tomorrow")) {
    const d = new Date(now);
    d.setDate(now.getDate() + 1);
    return formatDateDDMMYYYY(d);
  }
  if (lower.includes("today")) {
    return formatDateDDMMYYYY(now);
  }

  const ddmmyyyyMatch = text.match(/\b(\d{2}\/\d{2}\/\d{4})\b/);
  if (ddmmyyyyMatch && isValidDDMMYYYY(ddmmyyyyMatch[1])) {
    return ddmmyyyyMatch[1];
  }

  return null;
}

function getSpecialties() {
  return [...new Set(doctors.map((d) => d.specialty))];
}

function formatSpecialtyMenu() {
  return getSpecialties()
    .map((spec, i) => `  ${i + 1}. ${spec}`)
    .join("\n");
}

function promptSpecialtyChoice(prefix = "") {
  state.step = "ASK_SPECIALTY";
  return `${prefix}Here are our specialties:\n${formatSpecialtyMenu()}\nPlease reply with the specialty number (1-${getSpecialties().length}) or specialty name.`;
}

function promptDoctorsInSpecialty(specialty, prefix = "") {
  const docs = doctors.filter(
    (d) => d.specialty.toLowerCase() === specialty.toLowerCase()
  );
  state.selectedSpecialty = specialty;
  state.specialtyDoctors = docs;
  state.step = "ASK_DOCTOR";

  const docList = docs
    .map((d, i) => `  ${i + 1}. ${d.name} (${d.id})`)
    .join("\n");
  return `${prefix}Doctors available under ${specialty}:\n${docList}\nPlease reply with the doctor number (1-${docs.length}) or doctor's name.`;
}

function resolveSpecialty(input) {
  const specs = getSpecialties();
  const num = parseInt(input.trim(), 10);
  if (!isNaN(num) && num >= 1 && num <= specs.length) {
    return specs[num - 1];
  }
  const q = input.toLowerCase().trim();
  return (
    specs.find((s) => s.toLowerCase() === q) ||
    specs.find((s) => s.toLowerCase().includes(q)) ||
    null
  );
}

function getAvailableSlots(doctor, date) {
  if (doctor.unavailableDates.includes(date)) {
    return [];
  }

  const extra = doctor.extraSlots[date] || [];
  const blocked = doctor.blockedSlots[date] || [];
  const allSlots = [...new Set([...doctor.defaultSlots, ...extra])];

  const bookedSlots = appointments
    .filter(
      (a) =>
        a.doctorId === doctor.id &&
        a.date === date &&
        a.status === "CONFIRMED"
    )
    .map((a) => a.slot);

  return allSlots.filter(
    (slot) => !blocked.includes(slot) && !bookedSlots.includes(slot)
  );
}

function findDoctorsByQuery(input) {
  const q = input.toLowerCase().trim();
  return doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.specialty.toLowerCase().includes(q) ||
      d.id.toLowerCase() === q
  );
}

function resetState() {
  state = {
    flow: null,
    step: null,
    date: null,
    selectedSpecialty: null,
    specialtyDoctors: [],
    doctorId: null,
    availableSlots: [],
    slot: null,
    patientName: null,
    patientAge: null,
    targetAppointmentId: null,
  };
}

// ==========================================
// 3. PATIENT CHAT ENGINE
// ==========================================
function handlePatientMessage(rawInput) {
  const input = rawInput.trim();
  const lower = input.toLowerCase();

  if (!input) return "Please type a message or command.";

  if (lower === "reset" || lower === "exit flow") {
    resetState();
    return "Conversation reset. How can I help you today?";
  }

  if (
    lower.includes("chest pain") ||
    lower.includes("severe bleeding") ||
    lower.includes("unconscious") ||
    lower.includes("emergency")
  ) {
    resetState();
    return "ALERT: If this is a medical emergency, please go to the Emergency Ward immediately or call emergency services. I am connecting you to human front-desk staff right away.";
  }

  // ---- ACTIVE BOOKING FLOW ----
  if (state.flow === "BOOK") {
    if (state.step === "ASK_SPECIALTY") {
      const chosenSpec = resolveSpecialty(input);
      if (!chosenSpec) {
        return `Please choose a valid specialty number (1-${getSpecialties().length}) or specialty name:\n${formatSpecialtyMenu()}`;
      }
      return promptDoctorsInSpecialty(chosenSpec);
    }

    if (state.step === "ASK_DOCTOR") {
      const pool = state.specialtyDoctors.length ? state.specialtyDoctors : doctors;
      const idx = parseInt(input, 10) - 1;
      let doc = null;

      if (!isNaN(idx) && pool[idx]) {
        doc = pool[idx];
      } else {
        doc = pool.find(
          (d) =>
            d.name.toLowerCase().includes(lower) || d.id.toLowerCase() === lower
        );
      }

      if (!doc) {
        return `Please enter a valid doctor number (1-${pool.length}) or doctor's name from the list above.`;
      }

      state.doctorId = doc.id;
      if (!state.date) {
        state.step = "ASK_DATE";
        return `Selected ${doc.name} (${doc.specialty}). What date would you like to visit? (e.g., today, tomorrow, or DD/MM/YYYY)`;
      }
      return showSlotsForBooking(doc, state.date);
    }

    if (state.step === "ASK_DATE") {
      const parsedDate = parseDateFromText(input);
      if (!parsedDate) {
        return "Please enter a valid date like 'today', 'tomorrow', or DD/MM/YYYY (e.g., 15/12/2026).";
      }
      state.date = parsedDate;
      const doc = doctors.find((d) => d.id === state.doctorId);
      return showSlotsForBooking(doc, state.date);
    }

    if (state.step === "ASK_SLOT") {
      const index = parseInt(input, 10) - 1;
      let chosenSlot = null;

      if (!isNaN(index) && state.availableSlots[index]) {
        chosenSlot = state.availableSlots[index];
      } else {
        chosenSlot = state.availableSlots.find(
          (s) => s.toLowerCase() === lower
        );
      }

      if (!chosenSlot) {
        return `Please choose a valid slot number (1-${state.availableSlots.length}) or type the exact time.`;
      }

      state.slot = chosenSlot;
      state.step = "ASK_AGE";
      return `Got it (${chosenSlot}). What is the patient's age?`;
    }

    if (state.step === "ASK_AGE") {
      const ageMatch = input.match(/\d+/);
      const age = ageMatch ? parseInt(ageMatch[0], 10) : NaN;

      if (isNaN(age) || age <= 0 || age > 125) {
        return "Please enter a valid patient age in years (e.g., 24).";
      }

      if (age < 18) {
        const msg = `Sorry, patients must be at least 18 years old to book an appointment through this system (entered age: ${age}). Please have a parent or guardian contact our front desk for assistance.`;
        resetState();
        return msg;
      }

      state.patientAge = age;
      state.step = "ASK_NAME";
      return `Age verified (${age} years). What is the patient's full name?`;
    }

    if (state.step === "ASK_NAME") {
      state.patientName = input;
      const doc = doctors.find((d) => d.id === state.doctorId);
      const aptId = `APT-${appointmentCounter++}`;

      appointments.push({
        id: aptId,
        patientName: state.patientName,
        patientAge: state.patientAge,
        doctorId: doc.id,
        doctorName: doc.name,
        specialty: doc.specialty,
        date: state.date,
        slot: state.slot,
        status: "CONFIRMED",
      });

      const confirmation =
        `Appointment Confirmed!\n` +
        `  Appointment ID : ${aptId}\n` +
        `  Patient        : ${state.patientName} (Age: ${state.patientAge})\n` +
        `  Doctor         : ${doc.name} (${doc.specialty})\n` +
        `  Date & Time    : ${state.date} at ${state.slot}`;
      resetState();
      return confirmation;
    }
  }

  // ---- ACTIVE RESCHEDULE FLOW ----
  if (state.flow === "RESCHEDULE") {
    if (state.step === "ASK_APT_ID") {
      const apt = appointments.find(
        (a) => a.id.toLowerCase() === lower && a.status === "CONFIRMED"
      );
      if (!apt) {
        return "I couldn't find an active appointment with that ID (e.g., APT-1001). Please check and enter it again, or type 'reset'.";
      }
      state.targetAppointmentId = apt.id;
      state.doctorId = apt.doctorId;
      state.step = "ASK_NEW_DATE";
      return `Found appointment ${apt.id} for ${apt.patientName} with ${apt.doctorName} on ${apt.date} at ${apt.slot}.\nWhat new date would you like? (e.g., tomorrow or DD/MM/YYYY)`;
    }

    if (state.step === "ASK_NEW_DATE") {
      const parsedDate = parseDateFromText(input);
      if (!parsedDate) {
        return "Please enter a valid date like 'today', 'tomorrow', or DD/MM/YYYY.";
      }
      const doc = doctors.find((d) => d.id === state.doctorId);
      const slots = getAvailableSlots(doc, parsedDate);
      if (slots.length === 0) {
        return `Sorry, ${doc.name} has no available slots on ${parsedDate}. Please enter another date (DD/MM/YYYY).`;
      }
      state.date = parsedDate;
      state.availableSlots = slots;
      state.step = "ASK_NEW_SLOT";
      const slotList = slots.map((s, i) => `  ${i + 1}. ${s}`).join("\n");
      return `Available slots for ${doc.name} on ${parsedDate}:\n${slotList}\nReply with the slot number to confirm your new time.`;
    }

    if (state.step === "ASK_NEW_SLOT") {
      const index = parseInt(input, 10) - 1;
      const chosenSlot =
        (!isNaN(index) && state.availableSlots[index]) ||
        state.availableSlots.find((s) => s.toLowerCase() === lower);

      if (!chosenSlot) {
        return `Please select a valid slot number (1-${state.availableSlots.length}).`;
      }

      const apt = appointments.find((a) => a.id === state.targetAppointmentId);
      apt.date = state.date;
      apt.slot = chosenSlot;

      const msg =
        `Appointment Rescheduled!\n` +
        `  Appointment ID : ${apt.id}\n` +
        `  Doctor         : ${apt.doctorName}\n` +
        `  New Date/Time  : ${apt.date} at ${apt.slot}`;
      resetState();
      return msg;
    }
  }

  // ---- ACTIVE CANCEL FLOW ----
  if (state.flow === "CANCEL") {
    if (state.step === "ASK_APT_ID") {
      const apt = appointments.find(
        (a) => a.id.toLowerCase() === lower && a.status === "CONFIRMED"
      );
      if (!apt) {
        return "No active appointment found with that ID. Please enter a valid ID (e.g., APT-1001) or type 'reset'.";
      }
      apt.status = "CANCELLED";
      resetState();
      return `Appointment ${apt.id} (${apt.doctorName} on ${apt.date} at ${apt.slot}) has been cancelled and the slot is now free.`;
    }
  }

  // ---- NEW INTENT DETECTION ----
  if (lower.includes("cancel")) {
    state.flow = "CANCEL";
    state.step = "ASK_APT_ID";
    return "I can help you cancel your appointment. Please provide your Appointment ID (e.g., APT-1001).";
  }

  if (lower.includes("reschedule") || lower.includes("change appointment")) {
    state.flow = "RESCHEDULE";
    state.step = "ASK_APT_ID";
    return "I can help you reschedule. Please share your Appointment ID (e.g., APT-1001).";
  }

  if (
    lower.includes("book") ||
    lower.includes("appointment") ||
    lower.includes("meet") ||
    lower.includes("consult")
  ) {
    state.flow = "BOOK";
    const detectedDate = parseDateFromText(input);
    if (detectedDate) state.date = detectedDate;

    const dateAck = detectedDate ? `Noted for ${detectedDate}. ` : "";
    return promptSpecialtyChoice(dateAck);
  }

  if (lower.includes("hour") || lower.includes("timing") || lower.includes("open")) {
    return "Our outpatient clinic is open Monday to Saturday, 9:00 AM to 6:00 PM. Emergency services operate 24/7.";
  }

  if (lower.includes("specialt") || lower.includes("department") || lower.includes("doctor")) {
    state.flow = "BOOK";
    return promptSpecialtyChoice("");
  }

  return "Hello! I am your AI Hospital Receptionist. I can help you book, reschedule, or cancel an appointment, or answer questions about our specialties and clinic hours.";
}

function showSlotsForBooking(doctor, date) {
  const slots = getAvailableSlots(doctor, date);
  if (slots.length === 0) {
    state.step = "ASK_DATE";
    return `Sorry, ${doctor.name} is unavailable or fully booked on ${date}. Please enter another date (e.g., tomorrow or DD/MM/YYYY) or type 'reset'.`;
  }
  state.availableSlots = slots;
  state.step = "ASK_SLOT";
  const slotList = slots.map((s, i) => `  ${i + 1}. ${s}`).join("\n");
  return `Available slots for ${doctor.name} (${doctor.specialty}) on ${date}:\n${slotList}\nPlease reply with the slot number (e.g., 1) to select your slot.`;
}

// ==========================================
// 4. ADMIN TERMINAL COMMANDS (Schedule Control)
// ==========================================
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function handleAdminCommand(cmd) {
  switch (cmd) {
    case "/specialties": {
      console.log("\n--- Specialties & Doctors ---");
      getSpecialties().forEach((spec, i) => {
        const docs = doctors
          .filter((d) => d.specialty === spec)
          .map((d) => `${d.name} (${d.id})`)
          .join(", ");
        console.log(`${i + 1}. ${spec}: ${docs}`);
      });
      console.log("-----------------------------\n");
      break;
    }

    case "/doctors": {
      console.log("\n--- Doctors & Availability ---");
      doctors.forEach((d) => {
        console.log(`${d.id}: ${d.name} (${d.specialty})`);
        console.log(`   Default Slots    : ${d.defaultSlots.join(", ")}`);
        console.log(
          `   Unavailable Dates: ${
            d.unavailableDates.length ? d.unavailableDates.join(", ") : "None"
          }`
        );
        console.log(`   Blocked Slots    : ${JSON.stringify(d.blockedSlots)}`);
      });
      console.log("------------------------------\n");
      break;
    }

    case "/add-doctor": {
      const name = await ask("Doctor Name (e.g., Dr. Meera Shah): ");
      const specialty = await ask("Specialty (e.g., Pediatrics): ");
      const slotsRaw = await ask(
        "Comma-separated slots (e.g., 10:00 AM, 02:00 PM): "
      );
      const defaultSlots = slotsRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const newDoc = {
        id: `DOC-${doctors.length + 1}`,
        name: name.trim(),
        specialty: specialty.trim(),
        defaultSlots: defaultSlots.length ? defaultSlots : ["10:00 AM", "03:00 PM"],
        unavailableDates: [],
        blockedSlots: {},
        extraSlots: {},
      };
      doctors.push(newDoc);
      console.log(`\nAdded ${newDoc.name} (${newDoc.specialty}) with ID ${newDoc.id}.\n`);
      break;
    }

    case "/set-unavailable": {
      const query = await ask("Doctor name or ID (e.g., DOC-1 or Dr. Arjun Kumar): ");
      const matches = findDoctorsByQuery(query);
      if (matches.length !== 1) {
        console.log("\nPlease enter a unique doctor name or exact ID (e.g., DOC-4).\n");
        break;
      }
      const doc = matches[0];
      const dateInput = await ask(
        "Date to mark unavailable (today, tomorrow, or DD/MM/YYYY): "
      );
      const date = parseDateFromText(dateInput);
      if (!date) {
        console.log("\nInvalid date format. Use today, tomorrow, or DD/MM/YYYY.\n");
        break;
      }
      const slotInput = await ask(
        "Specific slot to block (e.g., 11:00 AM) or press Enter for FULL DAY unavailable: "
      );

      if (!slotInput.trim()) {
        if (!doc.unavailableDates.includes(date)) {
          doc.unavailableDates.push(date);
        }
        console.log(`\nMarked ${doc.name} UNAVAILABLE for the full day on ${date}.\n`);
      } else {
        if (!doc.blockedSlots[date]) doc.blockedSlots[date] = [];
        doc.blockedSlots[date].push(slotInput.trim());
        console.log(`\nBlocked slot ${slotInput.trim()} for ${doc.name} on ${date}.\n`);
      }
      break;
    }

    case "/add-slot": {
      const query = await ask("Doctor name or ID (e.g., DOC-1): ");
      const matches = findDoctorsByQuery(query);
      if (matches.length !== 1) {
        console.log("\nPlease enter a unique doctor name or exact ID.\n");
        break;
      }
      const doc = matches[0];
      const dateInput = await ask("Date (today, tomorrow, or DD/MM/YYYY): ");
      const date = parseDateFromText(dateInput);
      if (!date) {
        console.log("\nInvalid date. Use today, tomorrow, or DD/MM/YYYY.\n");
        break;
      }
      const newSlot = await ask("New slot time (e.g., 05:30 PM): ");
      if (!doc.extraSlots[date]) doc.extraSlots[date] = [];
      doc.extraSlots[date].push(newSlot.trim());
      console.log(`\nAdded extra slot ${newSlot.trim()} for ${doc.name} on ${date}.\n`);
      break;
    }

    case "/appointments": {
      console.log("\n--- Booked Appointments ---");
      if (appointments.length === 0) {
        console.log("No appointments booked yet.");
      } else {
        appointments.forEach((a) => {
          console.log(
            `${a.id} | ${a.status} | ${a.patientName} (Age: ${a.patientAge}) -> ${a.doctorName} (${a.specialty}) on ${a.date} at ${a.slot}`
          );
        });
      }
      console.log("---------------------------\n");
      break;
    }

    default:
      console.log(
        "\nUnknown command. Available commands: /specialties, /doctors, /add-doctor, /set-unavailable, /add-slot, /appointments, /exit\n"
      );
  }
}

// ==========================================
// 5. MAIN TERMINAL LOOP
// ==========================================
async function main() {
  console.log("====================================================");
  console.log("  AI Hospital Receptionist (Terminal Chat Prototype)");
  console.log("====================================================");
  console.log("Patient examples:");
  console.log('  - "I want to book an appointment tomorrow"');
  console.log('  - "I want to book an appointment"');
  console.log('  - "Reschedule my appointment" / "Cancel appointment"');
  console.log("\nAdmin schedule commands:");
  console.log("  /specialties | /doctors | /add-doctor | /set-unavailable | /add-slot | /appointments | /exit");
  console.log("====================================================\n");

  while (true) {
    const userInput = await ask("You > ");
    const trimmed = userInput.trim();

    if (trimmed === "/exit") {
      console.log("Goodbye!");
      rl.close();
      break;
    }

    if (trimmed.startsWith("/")) {
      await handleAdminCommand(trimmed);
    } else {
      const reply = handlePatientMessage(trimmed);
      console.log(`\nAI Receptionist >\n${reply}\n`);
    }
  }
}

main();