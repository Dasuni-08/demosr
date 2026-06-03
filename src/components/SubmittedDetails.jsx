function SubmittedDetails({ data }) {

  return (
    <div className="submitted-card">

      <h3>
        Submitted Details
      </h3>

      <p>
        <strong>Name:</strong>
        {data.fullName}
      </p>

      <p>
        <strong>Student ID:</strong>
        {data.studentId}
      </p>

      <p>
        <strong>Email:</strong>
        {data.email}
      </p>

      <p>
        <strong>Year:</strong>
        {data.academicYear}
      </p>

      <p>
        <strong>Mode:</strong>
        {data.participationMode}
      </p>

    </div>
  );
}

export default SubmittedDetails;