import React from "react";
import Layouts from "./Layouts";
import "../styles/Employee.css";

const Employee = () => (
  <Layouts>
    <div className="section-box">
      {/* Initiation Type */}
      <div className="section-row">
        <div>
          <div className="section-title">Initiation Type</div>
          <div className="radio-group">
            <label className="custom-radio">
              <input type="radio" name="initiation" checked readOnly />
              <span className="radio-dot"></span>
              <span className="radio-label">For Me</span>
            </label>
            <label className="custom-radio">
              <input type="radio" name="initiation" readOnly />
              <span className="radio-dot"></span>
              <span className="radio-label">For My Reportee</span>
            </label>
          </div>
        </div>
      </div>
      {/* Project Details */}
      <div className="section-row" style={{marginTop: "30px"}}>
        <div>
          <div className="section-title" style={{marginBottom: "12px"}}>Project Details</div>
          <div>
            <label className="section-label required">Project</label>
            <select className="input-field input-field-lg" defaultValue="IoT_Advanced_Features_(SRI_B)_Y2025" style={{background: "#f7f7f7"}}>
              <option>IoT_Advanced_Features_(SRI_B)_Y2025</option>
            </select>
          </div>
        </div>
      </div>
      {/* Personal Information */}
      <div className="section-row" style={{marginTop: "36px"}}>
        <div>
          <div className="section-title">Personal Information</div>
        </div>
      </div>
      <div className="section-row">
        <div className="section-col">
          <label className="section-label required">Passport Number</label>
          <input type="text" className="input-field input-field-lg" value="3532242424244" readOnly style={{background: "#f7f7f7"}} />
        </div>
        <div className="section-col">
          <label className="section-label required">Date of Issue</label>
          <div className="input-with-icon">
            <input type="text" className="input-field input-field-lg" value="24-May-2025" readOnly style={{background: "#f7f7f7"}} />
            <span className="calendar-icon" />
          </div>
        </div>
        <div className="section-col">
          <label className="section-label required">Date of Expiry</label>
          <div className="input-with-icon">
            <input type="text" className="input-field input-field-lg" value="24-May-2040" readOnly style={{background: "#f7f7f7"}} />
            <span className="calendar-icon" />
          </div>
        </div>
      </div>
      <div className="section-row">
        <div className="section-col">
          <label className="section-label required">Full Name (As in Passport)</label>
          <input type="text" className="input-field input-field-lg" value="Manoj Kandan M" readOnly style={{background: "#f7f7f7"}} />
        </div>
        <div className="section-col">
          <label className="section-label required">Date of Birth</label>
          <div className="input-with-icon">
            <input type="text" className="input-field input-field-lg" value="24-May-2025" readOnly style={{background: "#f7f7f7"}} />
            <span className="calendar-icon" />
          </div>
        </div>
      </div>
      <div className="section-row">
        <div className="section-col-100">
          <label className="section-label required">Current Address</label>
          <input type="text" className="input-field input-field-lg" placeholder="Enter your Address" style={{background: "#f7f7f7"}} />
        </div>
      </div>
      <div className="section-row">
        <div className="section-col">
          <label className="section-label required">State / Province / Region</label>
          <select className="input-field input-field-lg" defaultValue="Karnataka" style={{background: "#f7f7f7"}}>
            <option>Karnataka</option>
          </select>
        </div>
        <div className="section-col">
          <label className="section-label required">Email ID (Personal)</label>
          <input type="email" className="input-field input-field-lg" value="Manojkandan20@gmail.com" readOnly style={{background: "#f7f7f7"}} />
        </div>
        <div className="section-col">
          <label className="section-label required">Email ID (Official)</label>
          <input type="email" className="input-field input-field-lg" value="Manoj.kandan@partner.samsung.com" readOnly style={{background: "#f7f7f7"}} />
        </div>
      </div>
      <div className="section-row">
        <div className="section-col">
          <label className="section-label">Mobile Number</label>
          <input type="text" className="input-field" value="+91 7550142047" readOnly />
        </div>
        <div className="section-col">
          <label className="section-label">Office Number (EXT no)</label>
          <input type="text" className="input-field" value="20-006" readOnly />
        </div>
      </div>
      <div className="section-row">
        <div className="section-col">
          <label className="section-label">Place to Travel</label>
          <select className="input-field" defaultValue="United State (Zone B)">
            <option>United State (Zone B)</option>
          </select>
        </div>
        <div className="section-col">
          <label className="section-label">Purpose of Travel</label>
          <input type="text" className="input-field" placeholder="xxx-xxx-xx-x" />
        </div>
      </div>
      <div className="section-row">
        <div className="section-col">
          <label className="section-label">From</label>
          <input type="date" className="input-field" value="2025-05-24" readOnly />
        </div>
        <div className="section-col">
          <label className="section-label required">To</label>
          <input type="date" className="input-field" value="2025-06-30" readOnly />
        </div>
      </div>
      {/* Visa Information Section */}
      <div className="section-row" style={{marginTop: '36px'}}>
        <div className="section-col-100">
          <div className="section-title">Visa Information (Korea Requirements)</div>
        </div>
      </div>
      <div className="section-row">
        <div className="section-col visa-radio-group">
          <label className="section-label">No of Entry</label>
          <div>
            <input type="radio" name="entry" checked readOnly /> <span>Single</span>
            <input type="radio" name="entry" style={{marginLeft: '24px'}} readOnly /> <span>Multiple (3 years Validity)</span>
          </div>
        </div>
        <div className="section-col visa-radio-group">
          <label className="section-label">Are you Holding any Valid Visa</label>
          <div>
            <input type="radio" name="validVisa" checked readOnly /> <span>Yes</span>
            <input type="radio" name="validVisa" style={{marginLeft: '24px'}} readOnly /> <span>No</span>
          </div>
        </div>
      </div>
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Country</th>
              <th>Visa Type</th>
              <th>Valid From</th>
              <th>Valid To</th>
              <th>Entries</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Somas hree Nandy</td>
              <td>23517968</td>
              <td>24-May-2025</td>
              <td>30-Jun-2025</td>
              <td>Single</td>
              <td>
                <span className="delete-icon">&#128465;</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {/* Attachment */}
      <div className="section-row">
        <div className="section-col-100">
          <label className="section-label">Attachment</label>
          <div className="attachment-box">
            <div className="pdf-icon">PDF</div>
            <div className="file-info">
              <div className="file-name">Flight Ticket.pdf</div>
              <div className="file-meta">11 Sep, 2023 | 12:24pm • 13MB</div>
            </div>
            <div className="download-btn">&#8681;</div>
          </div>
        </div>
      </div>
      {/* New Visa Details */}
      <div className="section-row">
        <div className="section-col-100">
          <div className="sub-header">New Visa Details</div>
        </div>
      </div>
      <div className="section-row">
        <div className="section-col">
          <label className="section-label required">Document Submitted On</label>
          <input type="date" className="input-field" value="2025-05-24" readOnly />
        </div>
        <div className="section-col visa-radio-group" style={{marginTop: '30px'}}>
          <label className="section-label">Visa Obtained</label>
          <input type="radio" name="visaObt" checked readOnly /> <span>Yes</span>
          <input type="radio" name="visaObt" style={{marginLeft: '24px'}} readOnly /> <span>No</span>
        </div>
        <div className="section-col">
          <label className="section-label required">Date of Issue</label>
          <input type="date" className="input-field" value="2025-05-24" readOnly />
        </div>
      </div>
      <div className="section-row">
        <div className="section-col-100">
          <label className="section-label required">Type of Visa</label>
          <input type="text" className="input-field" placeholder="xxx-xxx-xx-x" />
        </div>
      </div>
      <div className="section-row">
        <div className="section-col">
          <label className="section-label required">Validity From</label>
          <input type="date" className="input-field" value="2025-05-24" readOnly />
        </div>
        <div className="section-col">
          <label className="section-label required">Validity To</label>
          <input type="date" className="input-field" value="2025-06-30" readOnly />
        </div>
      </div>
      <div className="section-row">
        <div className="section-col-100">
          <span className="view-policies">&#128196; View Policies</span>
        </div>
      </div>
    </div>
  </Layouts>
);

export default Employee;