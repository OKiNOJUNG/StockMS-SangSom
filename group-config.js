/*!
 * StockMS Group Configuration — กลุ่มสุราแสงโสม
 * Isolated database & browser storage namespace.
 */
(function () {
    'use strict';
    window.__STOCKMS_GROUP_CONFIG__ = {
        groupId: 'sangsom',
        groupName: 'กลุ่มสุราแสงโสม',
        shortName: 'แสงโสม',
        storageNamespace: 'sangsom',
        hashPepper: 'stockms-sangsom-v1',
        defaultFactoryId: 'ms.ffd',
        expectedFactories: 5,
        archiveKeepMonths: 36,
        cloud: {
            xorKey: 90,
            apiKeyCipherBytes: [
                27, 19, 32, 59, 9, 35, 24, 2, 55, 8, 52, 17, 60, 46, 31, 48, 107, 110, 48, 107, 63, 51, 119, 34, 56, 23, 53, 35, 104, 28, 15, 31, 42, 54, 34, 2, 98, 62, 57
            ],
            authDomain: 'stockms-sangsom.firebaseapp.com',
            projectId: 'stockms-sangsom',
            storageBucket: 'stockms-sangsom.firebasestorage.app',
            messagingSenderId: '57592053601',
            appId: '1:57592053601:web:18583790e5145e6ff28f20'
        },
        seedUsers: [
            { username: 'admin', plain: 'admin321', role: 'admin', displayName: 'ผู้ดูแลระบบกลาง (Admin)' },
            { username: 'ms.snd', plain: 'mssnd', role: 'manager', displayName: 'ผู้จัดการกลุ่มสุราแสงโสม' },
            { username: 'ms.ffd', plain: 'msffd', role: 'factory', displayName: 'บริษัท เฟื่องฟูอนันต์ จำกัด' },
            { username: 'ms.msd', plain: 'msmsd', role: 'factory', displayName: 'บริษัท มงคลสมัย จำกัด' },
            { username: 'ms.ttd', plain: 'msttd', role: 'factory', displayName: 'บริษัท ธนภักดี จำกัด' },
            { username: 'ms.ksd', plain: 'msksd', role: 'factory', displayName: 'บริษัท กาญจนสิงขร จำกัด' }
        ]
    };
})();