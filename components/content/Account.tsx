const accountDetails = [
    { label: 'Mã nhân viên', value: 'NV001' },
    { label: 'Họ và tên', value: 'Nguyễn Văn A' },
    { label: 'Vai trò', value: 'Quản trị viên' },
    { label: 'Email', value: 'nguyenvana@example.com' },
    { label: 'Số điện thoại', value: '090-1234-5678' },
    { label: 'Ngày tham gia', value: '15/08/2023' },
];

export const Account = () => (
    <>
        <div className="page-header">
            <h2>Thông tin tài khoản</h2>
        </div>
        <div className="content-card account-info-card">
            <div className="info-grid">
                {accountDetails.map(item => (
                    <div className="info-item" key={item.label}>
                        <div className="info-label">{item.label}</div>
                        <div className="info-value">{item.value}</div>
                    </div>
                ))}
            </div>
             <div className="card-footer">
                <button className="edit-button">Chỉnh sửa thông tin</button>
            </div>
        </div>
    </>
);