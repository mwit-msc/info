---
title: เชื่อมต่อ Wi-Fi MWIT-WiFi
topic: it
summary: ตั้งค่ามือถือให้เข้าเครือข่าย MWIT-WiFi ด้วยบัญชีของโรงเรียน
official_source: https://service.mwit.ac.th/internet_connection.php
reviewed_at: 2026-12-13
owner_role: ทีมดูแลหมวดอินเทอร์เน็ตและบัญชี
---

## ขั้นตอน

ใน iPhone หรือ iPad

1. เปิด Settings แล้วเลือก Wi-Fi
2. เลือกเครือข่าย MWIT-WiFi
3. กรอกชื่อผู้ใช้ของบัญชีโรงเรียน ชื่อผู้ใช้ขึ้นต้นด้วย t, f หรือ s
4. กรอกรหัสผ่านของบัญชี แล้วกด Join
5. พอมีใบรับรองขึ้นมา กด Trust มุมขวาบน
6. ถ้ามีเครื่องหมายถูกหน้าชื่อ MWIT-WiFi แสดงว่าใช้อินเทอร์เน็ตได้แล้ว

ใน Android

1. เปิด Settings แล้วเลือก Wi-Fi
2. เลือกเครือข่าย MWIT-WiFi
3. ถ้าเครื่องให้กรอกชื่อผู้ใช้กับรหัสผ่านได้เลย ให้กรอกแล้วกด Connect
4. ถ้าไม่แน่ใจ ให้เลือก Advanced options แล้วตั้งค่า EAP Method เป็น PEAP และ Phase 2 Authentication เป็น MSCHAPV2
5. ตั้ง CA Certificate เป็น Do not validate
6. ใส่ชื่อผู้ใช้ในช่อง Identity และ Anonymous Identity แล้วใส่รหัสผ่าน จากนั้นกด Connect

## ข้อควรรู้

- คู่มือของโรงเรียนเขียนถึงบุคลากรเป็นหลัก เราเลยยืนยันไม่ได้ว่าบัญชีนักเรียนทุกแบบใช้ได้
- Android บางยี่ห้อไม่ให้เลือก Do not validate ในหน้าคู่มือมีวิธีตั้งค่าอีกแบบไว้ให้
- ถ้า Android เลือก Do not validate ไม่ได้ ให้ตั้ง CA Certificate เป็น Use system certificates ตั้ง Online Certificate Status เป็น Do not verify และใส่ Domain เป็น wpa.mwit.ac.th
- ถ้าเลือก Do not validate หรือกด Trust เครื่องจะไม่ตรวจว่าเครือข่ายเป็นของจริงหรือเปล่า เครือข่ายปลอมที่ใช้ชื่อเดียวกันจึงอาจขโมยรหัสผ่านได้ ให้เชื่อมต่อเฉพาะตอนอยู่ในโรงเรียน ถ้าสงสัยว่าต่อผิดเครือข่าย ให้เปลี่ยนรหัสผ่านทันที
- ใน macOS ให้เชื่อมต่อ MWIT-WiFi แล้วกรอกชื่อผู้ใช้และรหัสผ่าน กด OK และพอมีใบรับรองขึ้นมา กด Continue
- หน้า service.mwit.ac.th/wifi ใช้ดูสถานะการเชื่อมต่อ Wi-Fi ครอบคลุมอาคาร 1, 2, 3, 4, 5, 6, 9, 14, 15 และ 16 ส่วนหน้า [e-Service](https://www.mwit.ac.th/service/) ของโรงเรียนบอกอาคารต่างออกไปเล็กน้อย ถ้าไม่มีสัญญาณ ติดต่อ cpc@mwit.ac.th ซึ่งเป็นอีเมลที่หน้าสถานะแสดงไว้
