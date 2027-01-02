(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    }
    if (root) {
        root.RentCalc = api;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this, () => {
    /**
     * Parses a numeric input safely, returning a finite number or fallback.
     * @param {string|number} value
     * @param {number} fallback
     * @returns {number}
     */
    const parseFiniteNumber = (value, fallback = 0) => {
        const parsed = parseFloat(value);
        return Number.isFinite(parsed) ? parsed : fallback;
    };

    /**
     * Parses an integer input safely, returning a finite integer or fallback.
     * @param {string|number} value
     * @param {number} fallback
     * @returns {number}
     */
    const parseFiniteInt = (value, fallback = 0) => {
        const parsed = parseInt(value, 10);
        return Number.isFinite(parsed) ? parsed : fallback;
    };

    /**
     * Rounds currency values to 2 decimal places to prevent floating-point drift.
     * @param {number} value
     * @returns {number}
     */
    const roundCurrency = (value) => {
        if (!Number.isFinite(value)) return 0;
        return Math.round((value + Number.EPSILON) * 100) / 100;
    };

    /**
     * Formats numbers using Indian locale grouping.
     * @param {number} num
     * @returns {string}
     */
    const formatNumber = (num) => {
        if (!Number.isFinite(num) || num === null) return '0';
        const rounded = roundCurrency(num);
        const normalized = rounded === 0 ? 0 : rounded;
        return normalized.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    };

    /**
     * Formats YYYY-MM-DD strings into DD/MM/YY without UTC timezone shifts.
     * @param {string} dateString
     * @returns {string}
     */
    const formatDateForReceipt = (dateString) => {
        if (!dateString) return '';
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);
        if (match) {
            return `${match[3]}/${match[2]}/${match[1].slice(-2)}`;
        }
        const d = new Date(dateString);
        if (Number.isNaN(d.getTime())) return '';
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = String(d.getFullYear()).slice(-2);
        return `${day}/${month}/${year}`;
    };

    /**
     * Normalizes typed charge names so receipt rows consistently end with " -".
     * @param {string} rawName
     * @returns {string}
     */
    const formatReceiptChargeLabel = (rawName) => {
        const cleaned = String(rawName || '').trim().replace(/[\s\-–:]+$/, '');
        return `${cleaned || 'Other'} -`;
    };

    /**
     * Calculates water consumption difference (clamped at 0) and rounded bill.
     * @param {number} prevReading
     * @param {number} presReading
     * @param {number} rate
     * @returns {{ diff: number, bill: number }}
     */
    const calculateWaterUsage = (prevReading, presReading, rate) => {
        const prev = Number.isFinite(prevReading) ? prevReading : 0;
        const pres = Number.isFinite(presReading) ? presReading : 0;
        const unitRate = Number.isFinite(rate) ? rate : 0;
        const diff = Math.max(0, pres - prev);
        const bill = Math.round(diff * unitRate) || 0;
        return { diff, bill };
    };

    /**
     * Sums all receipt line items with currency rounding.
     * @param {{ rent?: number, waterBill?: number, motor?: number, maintenance?: number, extraTotal?: number }} parts
     * @returns {number}
     */
    const calculateReceiptTotal = ({
        rent = 0,
        waterBill = 0,
        motor = 0,
        maintenance = 0,
        extraTotal = 0
    } = {}) => {
        return roundCurrency(
            (Number.isFinite(rent) ? rent : 0) +
            (Number.isFinite(waterBill) ? waterBill : 0) +
            (Number.isFinite(motor) ? motor : 0) +
            (Number.isFinite(maintenance) ? maintenance : 0) +
            (Number.isFinite(extraTotal) ? extraTotal : 0)
        );
    };

    /**
     * Strips filesystem-unsafe characters from receipt filename segments.
     * @param {string} value
     * @param {string} fallback
     * @param {string} replacement
     * @returns {string}
     */
    const sanitizeFilenamePart = (value, fallback = 'Tenant', replacement = '_') => {
        const trimmed = String(value || '').trim() || fallback;
        return trimmed.replace(/[\\/:*?"<>|]+/g, replacement);
    };

    return {
        parseFiniteNumber,
        parseFiniteInt,
        roundCurrency,
        formatNumber,
        formatDateForReceipt,
        formatReceiptChargeLabel,
        calculateWaterUsage,
        calculateReceiptTotal,
        sanitizeFilenamePart
    };
});
