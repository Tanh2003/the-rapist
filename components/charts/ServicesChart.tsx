import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export const ServicesChart = () => {
    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null);

    useEffect(() => {
        if (chartRef.current) {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
            const ctx = chartRef.current.getContext('2d');
            chartInstanceRef.current = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Massage Thái', 'Massage Đá Nóng', 'Trị liệu Cổ-Vai-Gáy', 'Massage chân'],
                    datasets: [{
                        label: 'Lượt sử dụng',
                        data: [300, 150, 220, 80],
                        backgroundColor: [
                            '#6A7047',
                            '#8F9668',
                            '#B5BC8B',
                            '#DCD8D0'
                        ],
                        hoverOffset: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#333'
                            }
                        }
                    }
                }
            });
        }
        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
            }
        };
    }, []);

    return (
        <div className="chart-container">
            <h3 className="chart-title">Tỷ lệ dịch vụ phổ biến</h3>
            <div className="chart-wrapper">
                 <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
};
