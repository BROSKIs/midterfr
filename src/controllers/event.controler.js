export const events = [
    { id: 101, title: "Resume Workshop", building: "Student Union", startTime: "2026-02-10T12:00:00" },
    { id: 102, title: "Tutoring Drop-In", building: "Math Lab", startTime: "2026-02-11T14:30:00" },
    { id: 103, title: "Career Fair Prep", building: "Career Center", startTime: "2026-02-12T10:00:00" },
    { id: 104, title: "Club Info Night", building: "Library", startTime: "2026-02-13T17:00:00" },
    { id: 105, title: "Scholarship Q&A", building: "Admin Building", startTime: "2026-02-14T09:00:00" }
];

export const getAllEvents = (req, res) => {
    res.status(200).json(events);
}

export const getEventById = (req, res) =>{
    const id = Number(req.params.id);
    const event = findById(id);
    if(event == null) res.status(404).json({
        "Message": `Id doesn't exist. ID: ${id} not found`,
        "data": null
    });
    res.status(200).json(event);
}

const findById = id => events.find(ev => ev.id === id) || null;