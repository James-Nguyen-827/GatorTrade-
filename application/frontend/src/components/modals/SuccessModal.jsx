import React from 'react';

const SuccessModal = ({ show, action }) => {

    if (!show) return null;
    
    return (
        <>
            <div className="modal fade show d-block" tabIndex="-1" aria-labelledby="sucessModal" aria-hidden={show ? "false" : "true"}            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-body">
                            <p className='fs-4 text-center pt-5'>
                            Post successfully sent. Please note<br />
                            it may take up to 24 hours before<br />
                            it gets reviewed by an admin
                            </p>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-primary" onClick={action}>I understand</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show"></div>
        </>
    );
};

export default SuccessModal;
