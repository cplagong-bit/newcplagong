document.addEventListener('DOMContentLoaded', () => {
    const itemsBody = document.getElementById('items-body');
    const btnAddItem = document.getElementById('btn-add-item');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const grandTotalEl = document.getElementById('grand-total');
    const btnPrint = document.getElementById('btn-print');
    const btnClear = document.getElementById('btn-clear');

    // Initialize with today's date
    document.getElementById('invoice-date').valueAsDate = new Date();

    let itemCount = 0;

    // Format number as Korean Won
    const formatCurrency = (amount) => {
        return '₩ ' + Math.round(amount).toLocaleString('ko-KR');
    };

    // Calculate totals
    const calculateTotals = () => {
        let subtotal = 0;
        const rows = itemsBody.querySelectorAll('.item-row');
        
        rows.forEach(row => {
            const qty = parseFloat(row.querySelector('.col-qty input').value) || 0;
            const price = parseFloat(row.querySelector('.col-price input').value) || 0;
            const amount = qty * price;
            
            row.querySelector('.col-amount').textContent = formatCurrency(amount);
            subtotal += amount;
        });

        const tax = subtotal * 0.1; // 10% VAT
        const grandTotal = subtotal + tax;

        subtotalEl.textContent = formatCurrency(subtotal);
        taxEl.textContent = formatCurrency(tax);
        grandTotalEl.textContent = formatCurrency(grandTotal);
    };

    // Add new item row
    const addItemRow = (desc = '', qty = 1, price = 0) => {
        itemCount++;
        const tr = document.createElement('tr');
        tr.className = 'item-row';
        tr.innerHTML = `
            <td>${itemCount}</td>
            <td><input type="text" placeholder="품목명 / 상세설명" value="${desc}" class="item-desc"></td>
            <td class="col-qty"><input type="number" min="1" value="${qty}" class="item-qty"></td>
            <td class="col-price"><input type="number" min="0" step="1000" value="${price}" class="item-price"></td>
            <td class="col-amount">₩ 0</td>
            <td class="no-print">
                <button class="btn btn-icon btn-remove" title="삭제">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;

        // Event listeners for this row
        const inputs = tr.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', calculateTotals);
        });

        tr.querySelector('.btn-remove').addEventListener('click', (e) => {
            tr.remove();
            updateRowNumbers();
            calculateTotals();
        });

        itemsBody.appendChild(tr);
        calculateTotals();
    };

    // Update row numbers after deletion
    const updateRowNumbers = () => {
        const rows = itemsBody.querySelectorAll('.item-row');
        itemCount = 0;
        rows.forEach(row => {
            itemCount++;
            row.querySelector('td:first-child').textContent = itemCount;
        });
    };

    // Add initial rows
    addItemRow('급여 아웃소싱 및 4대보험 관리 (월)', 1, 300000);
    addItemRow('취업규칙 등 사규 정비 컨설팅', 1, 1500000);
    addItemRow('노동사건(부당해고 등) 대리', 1, 3000000);

    // Event Listeners
    btnAddItem.addEventListener('click', () => addItemRow());

    btnPrint.addEventListener('click', () => {
        window.print();
    });

    btnClear.addEventListener('click', () => {
        if(confirm('작성된 모든 내용을 초기화하시겠습니까?')) {
            // Reset inputs
            document.querySelectorAll('input[type="text"], textarea').forEach(el => el.value = '');
            document.getElementById('invoice-date').valueAsDate = new Date();
            
            // Default company values
            document.getElementById('company-name').value = '삼봉노무법인';
            document.getElementById('company-address').value = '경기도 부천시 중동 1033, 3층 삼봉노무법인';
            document.getElementById('company-rep').value = '대표노무사 공병수';
            
            // Clear items and add 1 blank row
            itemsBody.innerHTML = '';
            itemCount = 0;
            addItemRow();
        }
    });
});
