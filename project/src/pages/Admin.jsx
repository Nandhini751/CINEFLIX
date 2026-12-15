
import './Admin.css';

function Admin() {
  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>
      <p>Welcome to CINIFLIX Content Management</p>

      <div className="admin-options">
        <div className="admin-card">
          <h2>Manage Movies</h2>
          <p>Add, edit and delete movies.</p>
        </div>

        <div className="admin-card">
          <h2>Manage TV Series</h2>
          <p>Manage TV series and seasons.</p>
        </div>

        <div className="admin-card">
          <h2>Manage Episodes</h2>
          <p>Manage episodes of TV series.</p>
        </div>
      </div>
    </div>
  );
}

export default Admin;
