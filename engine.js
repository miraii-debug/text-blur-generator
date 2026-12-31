/* BlurText: 글자 위로 하이라이트 블러가 지나가는 모션 엔진.
   - 위치는 실제 경과 시간의 순수 함수입니다.
   - 블러는 글자가 바뀔 때 한 번만 미리 그려 두고, 재생 중에는 마스크만 옮깁니다. */
(() => {
const LETTERS = [[["U",0,29,142,"M28.7 -134.1L57.7 -134.1C57.8 -115.1 57.8 -96.2 57.8 -77.3C57.8 -71.9 57.8 -66.6 57.8 -61.3C57.8 -55.1 57.5 -48.9 58.9 -42.8C61.1 -33.0 67.1 -25.0 77.3 -22.5C88.3 -19.9 101.7 -22.4 107.5 -33.1C109.7 -37.1 110.8 -41.6 111.4 -46.0C112.1 -50.7 111.7 -55.7 111.7 -60.5C111.7 -69.1 111.7 -77.8 111.7 -86.5C111.7 -102.3 111.9 -118.2 111.9 -134.1L141.3 -134.1C141.3 -115.7 141.3 -97.4 141.3 -79.1C141.3 -67.4 141.9 -54.1 140.3 -42.6C139.7 -37.9 138.5 -33.1 136.8 -28.6C133.2 -18.8 125.9 -10.2 116.6 -5.4C101.1 2.6 75.1 3.1 58.9 -2.9C55.0 -4.4 51.3 -6.3 47.9 -8.7C41.4 -13.4 36.5 -20.2 33.5 -27.6C28.6 -39.8 28.7 -53.0 28.7 -66.0C28.7 -73.2 28.7 -80.3 28.7 -87.5C28.7 -103.0 28.7 -118.5 28.7 -134.1Z"],["n",1,164,255,"M226.3 -0.8C226.3 -14.7 226.3 -28.5 226.3 -42.3C226.3 -46.7 226.3 -51.0 226.3 -55.3C226.3 -60.1 226.6 -65.1 225.4 -69.8C223.4 -77.5 218.0 -80.8 210.3 -80.8C202.3 -80.7 196.5 -77.4 193.8 -69.7C191.0 -61.8 191.9 -42.4 191.9 -33.3C191.9 -22.5 191.9 -11.6 191.9 -0.8L163.9 -0.8L163.9 -101.1L190.9 -101.1L191.9 -89.1C193.5 -91.0 194.9 -93.0 196.7 -94.7C203.4 -101.1 212.9 -103.6 222.0 -103.3C234.8 -102.8 243.9 -97.8 249.7 -86.2C251.3 -83.0 252.4 -79.7 253.1 -76.3C254.3 -70.2 254.3 -64.0 254.3 -57.8C254.3 -53.0 254.3 -48.2 254.3 -43.3C254.3 -29.2 254.3 -15.0 254.3 -0.8L226.3 -0.8Z"],["w",2,268,416,"M356.9 -0.8C354.3 -11.3 352.2 -21.8 349.9 -32.4C348.3 -39.5 346.5 -46.6 345.0 -53.8C344.7 -55.3 342.7 -66.1 342.4 -66.5C342.2 -66.8 342.5 -67.4 342.2 -67.5C341.9 -67.6 341.5 -67.0 341.4 -67.2C341.3 -66.8 340.7 -66.8 340.6 -66.4C340.6 -66.3 340.6 -66.1 340.5 -65.9C340.2 -65.2 339.4 -60.2 339.2 -59.0C338.3 -54.1 337.2 -49.2 336.1 -44.4C332.8 -29.8 329.1 -15.3 325.5 -0.8L295.6 -0.8L267.2 -101.1L296.5 -101.1C298.3 -92.9 300.3 -84.8 302.1 -76.6C305.9 -59.6 309.4 -42.5 312.5 -25.4C315.7 -41.6 319.4 -57.7 323.2 -73.7C325.4 -82.9 327.5 -92.0 329.9 -101.1L355.8 -101.1L372.1 -28.6L388.8 -101.1L416.3 -101.1L386.5 -0.8L356.9 -0.8Z"],["a",3,422,512,"M483.2 -63.4C483.2 -64.3 483.0 -65.3 483.0 -66.2C482.8 -69.8 483.2 -73.6 481.5 -77.0C480.5 -78.8 479.1 -80.2 477.4 -81.2C472.1 -84.3 460.6 -84.3 456.1 -79.9C453.7 -77.6 453.0 -74.2 452.0 -71.2L425.7 -71.2C426.1 -73.4 426.3 -75.7 426.8 -77.8C428.1 -83.4 431.0 -88.9 435.1 -92.9C437.2 -95.0 439.8 -96.8 442.4 -98.1C456.4 -105.3 483.1 -105.3 496.6 -97.1C501.0 -94.4 504.7 -90.4 506.9 -85.8C508.9 -81.7 509.7 -77.3 510.2 -72.8C510.8 -65.8 510.4 -58.7 510.4 -51.8C510.4 -34.8 510.0 -17.8 511.6 -0.9L484.7 -0.9L483.2 -9.6C481.7 -8.1 480.4 -6.4 478.7 -5.0C472.5 -0.0 464.2 1.4 456.5 1.5C435.8 1.5 420.7 -9.5 421.4 -31.5C421.6 -38.5 423.8 -45.4 428.6 -50.7C432.7 -55.1 438.6 -58.3 444.3 -60.1C456.9 -64.1 470.2 -63.4 483.2 -63.4ZM483.0 -46.4C475.0 -46.4 465.2 -47.3 457.7 -44.3C455.4 -43.4 453.2 -42.1 451.6 -40.1C447.5 -34.8 448.3 -25.9 453.5 -21.5C456.7 -18.8 461.3 -18.2 465.3 -18.5C482.3 -19.5 482.8 -32.8 483.0 -46.4Z"],["v",4,523,621,"M555.9 -0.8L521.8 -101.0L552.0 -101.0C554.6 -91.4 557.2 -81.8 559.8 -72.1C562.2 -63.1 564.7 -54.1 567.0 -45.1C568.6 -38.8 569.9 -32.4 571.3 -26.0C573.0 -33.7 574.8 -41.2 576.9 -48.8C579.3 -57.9 582.3 -67.0 585.1 -76.0C587.6 -84.4 590.0 -92.8 592.7 -101.1L620.4 -101.1L585.0 -0.8L555.9 -0.8Z"],["e",5,627,721,"M720.2 -44.9L654.2 -44.9C654.9 -38.4 655.7 -32.6 659.7 -27.2C661.6 -24.8 664.0 -22.9 666.8 -21.8C672.5 -19.4 681.8 -19.7 686.8 -23.7C689.3 -25.7 690.6 -28.4 692.1 -31.0L720.2 -31.0C719.8 -30.0 719.2 -29.0 718.7 -28.0C718.0 -26.5 717.6 -24.9 716.9 -23.3C714.9 -19.0 711.9 -14.9 708.7 -11.5C700.7 -3.1 688.8 0.9 677.5 1.4C668.5 1.7 659.4 0.6 651.2 -3.3C636.9 -10.1 629.0 -24.9 626.8 -40.1C626.3 -43.5 626.3 -47.1 626.3 -50.6C626.4 -56.9 627.1 -63.2 628.7 -69.4C635.3 -93.3 654.5 -104.8 678.7 -103.1C687.4 -102.5 695.9 -100.4 703.1 -95.2C716.0 -85.9 720.6 -69.2 720.7 -54.0C720.8 -52.1 720.9 -50.0 720.6 -48.0C720.5 -47.0 720.3 -45.9 720.2 -44.9ZM654.9 -62.1L692.6 -62.1C692.4 -67.3 692.1 -71.9 689.1 -76.4C682.8 -85.9 666.5 -85.5 659.8 -76.7C656.6 -72.5 655.8 -67.2 654.9 -62.1Z"],["r",6,740,801,"M740.0 -0.9L740.0 -101.0L767.8 -101.0L767.8 -85.2C768.6 -86.2 769.6 -87.3 770.4 -88.3C771.8 -90.1 773.0 -92.1 774.7 -93.8C782.2 -101.3 790.2 -102.6 800.3 -103.3L800.3 -76.9C792.0 -76.6 783.2 -76.6 776.5 -70.9C766.1 -62.3 768.0 -40.9 768.0 -28.6C768.0 -19.3 768.0 -10.1 768.0 -0.9L740.0 -0.9Z"],["i",7,816,844,"M843.5 -117.2L815.4 -117.2L815.4 -142.1L843.5 -142.1L843.5 -117.2ZM815.4 -0.8L815.4 -101.1L843.5 -101.1L843.5 -0.8L815.4 -0.8Z"],["n",8,869,959,"M930.6 -0.8C930.6 -13.6 930.6 -26.4 930.6 -39.2C930.6 -43.9 930.6 -48.5 930.6 -53.2C930.6 -58.9 931.1 -65.0 929.4 -70.6C928.6 -73.4 927.0 -76.2 924.6 -78.0C918.8 -82.3 907.4 -81.6 902.3 -76.6C900.2 -74.6 898.9 -72.0 898.0 -69.3C895.9 -62.8 896.4 -55.7 896.4 -49.0C896.4 -44.1 896.4 -39.3 896.4 -34.5C896.4 -23.2 896.4 -12.0 896.4 -0.8L868.3 -0.8L868.3 -101.1L895.3 -101.1L896.3 -89.1C897.9 -91.1 899.4 -93.2 901.2 -94.9C907.7 -101.2 917.2 -103.6 926.1 -103.3C933.4 -103.1 940.3 -101.2 946.1 -96.5C957.7 -87.2 958.4 -71.8 958.4 -58.1C958.4 -53.2 958.4 -48.4 958.4 -43.5C958.4 -29.3 958.4 -15.1 958.4 -0.8L930.6 -0.8Z"],["g",9,978,1075,"M979.3 7.6L1007.6 7.6C1009.2 10.6 1010.5 13.7 1013.4 15.8C1020.0 20.6 1032.5 20.2 1039.0 15.4C1041.1 13.9 1042.5 11.9 1043.7 9.6C1047.3 2.2 1046.8 -6.9 1046.7 -15.0C1045.0 -13.1 1043.4 -11.1 1041.5 -9.4C1033.6 -2.3 1021.9 -1.0 1011.8 -2.6C991.9 -5.6 980.5 -22.5 977.8 -41.4C977.2 -45.3 977.2 -49.4 977.3 -53.4C978.1 -78.2 992.0 -101.4 1018.7 -103.2C1026.6 -103.8 1035.7 -102.4 1042.0 -97.3C1043.8 -95.8 1045.2 -94.0 1046.7 -92.3L1048.2 -101.1L1074.3 -101.1C1074.4 -81.1 1074.1 -61.2 1074.1 -41.2C1074.1 -34.6 1074.1 -27.9 1074.1 -21.2C1074.1 -14.2 1074.2 -7.2 1073.4 -0.2C1072.8 4.5 1071.8 9.4 1070.1 13.9C1067.6 20.3 1063.7 26.1 1058.2 30.2C1054.6 32.9 1050.5 34.9 1046.2 36.4C1033.6 40.6 1014.9 40.6 1002.3 36.2C996.2 34.0 990.5 30.4 986.4 25.4C982.0 19.9 980.7 14.2 979.3 7.6ZM1031.8 -25.0C1047.3 -28.0 1048.2 -44.7 1047.5 -57.6C1046.9 -69.2 1044.1 -79.5 1030.7 -80.8C1028.0 -81.0 1025.4 -81.0 1022.7 -80.5C1008.4 -77.6 1005.0 -60.2 1006.1 -47.9C1006.4 -44.9 1006.8 -41.9 1007.8 -39.0C1011.5 -28.6 1020.8 -22.9 1031.8 -25.0Z"],["B",11,1149,1256,"M1148.8 -0.8L1148.8 -134.0C1161.6 -134.3 1174.5 -134.1 1187.4 -134.1C1197.8 -134.1 1212.5 -134.9 1222.4 -132.8C1239.3 -129.1 1252.0 -117.8 1251.7 -99.6C1251.5 -89.7 1248.1 -81.3 1240.6 -74.9C1239.0 -73.5 1237.3 -72.4 1235.6 -71.2C1237.9 -69.8 1240.2 -68.6 1242.4 -67.0C1251.1 -60.8 1255.5 -51.5 1255.6 -40.9C1255.6 -31.1 1252.2 -21.6 1245.4 -14.6C1229.7 1.6 1208.6 -0.8 1188.0 -0.8C1174.9 -0.8 1161.8 -0.7 1148.8 -0.8ZM1177.2 -111.7L1177.2 -81.7C1183.4 -81.6 1189.6 -81.6 1195.8 -81.6C1199.7 -81.7 1203.9 -81.3 1207.8 -81.8C1216.4 -82.8 1222.9 -87.2 1223.1 -96.4C1223.4 -104.9 1217.9 -110.0 1209.9 -111.3C1205.3 -112.0 1200.5 -111.7 1195.9 -111.7C1189.7 -111.7 1183.4 -111.7 1177.2 -111.7ZM1177.2 -59.0L1177.2 -23.2C1182.7 -23.2 1188.1 -23.2 1193.6 -23.2C1200.2 -23.2 1207.7 -22.6 1214.0 -24.6C1219.9 -26.5 1224.3 -31.0 1225.4 -37.2C1227.2 -47.9 1222.7 -55.7 1212.0 -58.2C1206.7 -59.4 1201.0 -59.1 1195.5 -59.1C1189.4 -59.1 1183.3 -59.1 1177.2 -59.0Z"],["a",12,1271,1361,"M1332.3 -63.4C1332.2 -64.3 1332.1 -65.3 1332.0 -66.2C1331.8 -69.9 1332.2 -73.6 1330.5 -77.0C1329.2 -79.4 1327.1 -81.1 1324.6 -82.1C1319.4 -84.1 1309.7 -84.0 1305.4 -80.2C1302.8 -77.9 1302.1 -74.3 1301.0 -71.2L1274.7 -71.2C1275.0 -73.4 1275.3 -75.7 1275.8 -77.9C1277.1 -83.5 1280.0 -88.9 1284.2 -93.0C1288.6 -97.2 1294.5 -99.9 1300.4 -101.4C1313.5 -104.7 1333.5 -104.2 1345.3 -97.3C1349.9 -94.6 1353.7 -90.5 1355.9 -85.7C1357.0 -83.3 1357.9 -80.7 1358.4 -78.1C1359.8 -70.6 1359.4 -62.8 1359.4 -55.2C1359.4 -43.7 1359.2 -32.1 1359.4 -20.6C1359.5 -14.0 1359.9 -7.4 1360.6 -0.8L1333.7 -0.8L1332.3 -9.7C1330.8 -8.1 1329.4 -6.4 1327.7 -5.0C1321.5 -0.0 1313.2 1.4 1305.5 1.4C1286.3 1.5 1270.6 -8.3 1270.3 -29.0C1270.0 -44.9 1278.3 -55.3 1293.3 -60.1C1305.9 -64.1 1319.3 -63.4 1332.3 -63.4ZM1332.0 -46.3C1324.6 -46.4 1316.5 -47.1 1309.3 -45.2C1304.4 -43.9 1300.3 -41.2 1298.7 -36.2C1296.9 -30.3 1298.9 -23.2 1304.5 -20.2C1310.3 -17.1 1320.3 -18.0 1325.4 -22.2C1327.0 -23.4 1328.2 -25.1 1329.1 -26.9C1332.2 -32.8 1332.0 -39.8 1332.0 -46.3Z"],["s",13,1376,1465,"M1375.4 -31.2L1402.8 -31.2C1404.1 -28.3 1405.2 -25.5 1407.6 -23.3C1409.4 -21.6 1411.7 -20.4 1414.1 -19.7C1418.8 -18.3 1427.9 -17.9 1432.1 -20.8C1434.2 -22.3 1435.4 -24.6 1435.7 -27.1C1436.0 -29.8 1435.2 -32.4 1433.2 -34.4C1428.9 -38.4 1418.4 -40.2 1412.7 -41.8C1402.7 -44.5 1387.6 -49.8 1382.2 -59.4C1380.7 -61.9 1379.9 -65.0 1379.5 -67.9C1379.0 -72.1 1379.1 -76.7 1380.3 -80.8C1382.3 -87.8 1386.9 -93.6 1393.2 -97.3C1404.6 -104.1 1423.4 -104.7 1436.1 -101.4C1442.5 -99.8 1449.1 -96.6 1453.7 -91.5C1459.0 -85.7 1460.3 -80.5 1461.7 -73.0L1435.4 -73.0C1434.2 -75.5 1433.2 -78.0 1431.1 -79.9C1425.4 -85.0 1407.9 -86.3 1406.6 -76.1C1406.4 -74.4 1406.8 -72.8 1407.8 -71.4C1414.6 -61.8 1457.0 -65.2 1463.3 -39.0C1464.5 -34.2 1464.6 -28.9 1463.6 -24.1C1459.3 -4.3 1438.7 1.5 1421.0 1.4C1407.6 1.4 1392.8 -1.3 1383.6 -12.0C1378.6 -17.8 1377.1 -23.9 1375.4 -31.2Z"],["e",14,1478,1572,"M1571.1 -44.9L1505.3 -44.9C1505.4 -42.9 1505.4 -40.8 1505.7 -38.8C1507.5 -27.8 1515.3 -19.8 1526.8 -20.3C1530.7 -20.5 1534.9 -21.4 1538.0 -23.9C1540.2 -25.8 1541.6 -28.6 1543.1 -31.0L1571.1 -31.0C1570.7 -30.0 1570.1 -29.0 1569.7 -28.1C1568.5 -25.4 1567.7 -23.0 1566.2 -20.3C1557.6 -5.3 1542.4 1.3 1525.5 1.4C1493.5 1.7 1476.5 -20.9 1477.3 -51.5C1477.4 -57.7 1478.1 -63.9 1479.8 -69.8C1486.5 -93.0 1504.9 -104.5 1528.6 -103.2C1531.4 -103.1 1534.2 -102.9 1537.0 -102.3C1556.5 -98.7 1567.8 -84.0 1570.8 -65.1C1571.6 -60.3 1572.2 -52.9 1571.6 -48.1C1571.5 -47.1 1571.2 -45.9 1571.1 -44.9ZM1505.8 -62.1L1543.8 -62.1C1543.3 -66.6 1542.9 -71.0 1540.7 -75.1C1537.0 -82.0 1529.2 -84.2 1521.8 -83.0C1519.6 -82.7 1517.5 -82.1 1515.6 -81.0C1513.3 -79.7 1511.3 -77.7 1509.9 -75.5C1507.2 -71.5 1506.5 -66.8 1505.8 -62.1Z"],[",",15,1582,1624,"M1602.5 21.6L1581.0 21.6C1583.5 15.3 1586.0 9.1 1588.1 2.6C1592.1 -9.6 1594.1 -22.3 1595.2 -35.0L1623.6 -35.0C1622.1 -20.3 1618.4 -5.6 1611.5 7.6C1609.0 12.6 1605.8 17.2 1602.5 21.6Z"]],[["T",0,101,211,"M141.3 -1.0L141.3 -110.5L100.7 -110.5L100.7 -134.2L210.6 -134.2L210.6 -110.5L170.3 -110.5L170.3 -1.0L141.3 -1.0Z"],["o",1,202,301,"M257.0 1.1C226.6 3.8 204.4 -14.5 202.0 -45.1C199.7 -74.1 214.8 -99.9 245.4 -103.1C276.4 -106.4 297.5 -88.2 300.7 -57.5C302.5 -39.8 297.0 -20.3 282.8 -8.8C275.6 -2.9 266.2 0.3 257.0 1.1ZM256.2 -21.0C271.6 -24.6 273.3 -42.8 272.6 -55.8C271.9 -66.6 268.4 -77.9 256.6 -80.8C253.4 -81.6 250.0 -81.7 246.7 -81.0C231.4 -77.8 229.3 -59.2 230.2 -46.3C231.0 -36.0 235.2 -24.0 246.4 -21.1C249.6 -20.3 253.0 -20.2 256.2 -21.0Z"],["w",2,310,458,"M398.9 -1.0L383.8 -70.1C382.2 -63.2 380.9 -56.2 379.4 -49.3C377.9 -42.7 376.3 -36.3 374.7 -29.8C372.4 -20.2 370.3 -10.5 367.7 -1.0L337.7 -1.0L309.2 -101.2L338.7 -101.2L354.7 -26.9C357.5 -37.5 359.3 -48.3 361.8 -59.0C365.1 -73.1 368.5 -87.2 372.1 -101.2L398.0 -101.2L414.0 -28.5L430.9 -101.2L458.4 -101.2L428.5 -1.0L398.9 -1.0Z"],["a",3,464,554,"M525.5 -63.6C525.5 -64.5 525.3 -65.4 525.3 -66.3C525.1 -70.0 525.4 -73.7 523.6 -77.1C522.7 -78.9 521.3 -80.4 519.6 -81.4C514.3 -84.5 502.8 -84.3 498.2 -79.9C495.9 -77.6 495.2 -74.4 494.2 -71.4L467.9 -71.4C469.2 -79.8 470.8 -86.6 477.2 -92.9C489.9 -105.7 521.1 -106.2 536.5 -98.5C542.4 -95.5 547.2 -90.4 549.8 -84.2C553.6 -75.4 552.6 -61.8 552.6 -52.1C552.6 -42.1 552.4 -32.1 552.6 -22.1C552.7 -15.1 553.2 -8.1 553.7 -1.1L526.8 -1.1L525.5 -9.9C524.4 -8.7 523.4 -7.3 522.2 -6.2C516.1 -0.4 507.1 1.2 499.0 1.3C491.2 1.4 483.2 0.1 476.5 -4.2C462.8 -13.0 459.3 -33.9 468.1 -47.3C472.3 -53.7 479.5 -58.0 486.6 -60.3C499.0 -64.4 512.6 -63.5 525.5 -63.6ZM525.3 -46.5C517.2 -46.5 507.1 -47.4 499.6 -44.4C495.4 -42.7 492.3 -39.3 491.5 -34.9C489.3 -22.2 499.4 -17.1 510.4 -19.0C513.1 -19.4 515.6 -20.2 517.9 -21.8C520.0 -23.3 521.7 -25.5 522.8 -27.9C525.4 -33.6 525.3 -40.4 525.3 -46.5Z"],["r",4,578,638,"M577.1 -1.0L577.1 -101.2L604.6 -101.2L605.5 -85.4C606.9 -87.4 608.2 -89.6 609.8 -91.6C615.1 -98.0 622.8 -101.7 630.9 -103.0C633.1 -103.3 635.3 -103.3 637.4 -103.5L637.4 -77.0C629.3 -76.7 620.4 -76.7 613.8 -71.2C605.3 -64.1 605.4 -50.9 605.4 -40.8C605.4 -36.8 605.4 -32.8 605.4 -28.8C605.4 -19.5 605.4 -10.3 605.4 -1.0L577.1 -1.0Z"],["d",5,647,745,"M715.9 -95.1L716.0 -142.2L744.0 -142.2L744.0 -1.0L717.4 -1.0L715.9 -10.4C713.9 -8.3 711.9 -5.9 709.5 -4.2C701.6 1.2 690.3 2.2 681.0 0.9C664.7 -1.5 653.6 -13.8 649.0 -29.2C646.8 -36.7 646.1 -44.6 646.3 -52.4C646.4 -55.4 646.5 -58.4 646.9 -61.4C650.4 -83.9 664.4 -101.6 688.1 -103.3C695.7 -103.8 704.3 -103.2 710.9 -99.1C712.7 -97.9 714.3 -96.4 715.9 -95.1ZM703.2 -22.0C717.7 -26.3 717.9 -46.0 717.0 -58.3C716.6 -63.0 716.0 -68.2 713.6 -72.3C712.3 -74.6 710.6 -76.8 708.3 -78.2C703.3 -81.5 695.0 -81.9 689.4 -79.9C675.4 -75.1 673.6 -56.3 675.2 -43.7C676.6 -32.4 681.4 -22.0 694.3 -21.2C697.2 -21.0 700.3 -21.2 703.2 -22.0Z"],["t",7,806,869,"M820.8 -80.2L805.5 -80.2L805.5 -101.3L821.0 -101.3L821.0 -128.2L848.7 -128.2L848.7 -101.3L868.5 -101.3L868.5 -80.2L848.8 -80.2C848.7 -68.2 848.7 -56.2 848.7 -44.2C848.7 -39.8 848.2 -31.1 849.0 -27.2C849.4 -25.6 849.9 -24.0 851.2 -22.8C854.5 -19.6 861.3 -20.4 865.6 -20.4L865.6 -1.5C859.0 0.0 855.3 0.4 848.5 0.4C837.0 0.4 826.4 -2.1 822.7 -14.5C820.3 -22.5 820.9 -31.1 820.9 -39.3C820.9 -53.0 821.3 -66.6 820.8 -80.2Z"],["h",8,884,975,"M946.4 -1.0C946.4 -14.9 946.4 -28.7 946.4 -42.6C946.4 -46.7 946.4 -50.9 946.4 -55.1C946.4 -59.8 946.7 -64.9 945.6 -69.5C944.7 -72.9 942.9 -76.1 940.1 -78.2C934.6 -82.1 924.5 -81.6 919.2 -77.7C916.7 -75.8 915.0 -72.9 914.0 -69.9C911.6 -63.4 912.0 -56.0 911.9 -49.1C911.8 -44.5 911.7 -39.8 911.7 -35.1C911.7 -23.8 912.0 -12.4 911.9 -1.0L884.0 -1.0L884.0 -142.2L911.9 -142.2L911.9 -90.2C914.4 -92.7 916.9 -95.3 919.7 -97.4C926.6 -102.4 935.7 -104.0 944.0 -103.3C950.9 -102.8 957.4 -100.5 962.7 -95.9C973.5 -86.4 974.1 -72.5 974.1 -59.1C974.1 -54.1 974.1 -49.1 974.1 -44.1C974.1 -29.7 974.1 -15.4 974.1 -1.0L946.4 -1.0Z"],["e",9,994,1088,"M1087.0 -45.0L1021.2 -45.0C1021.6 -39.1 1022.0 -34.5 1025.3 -29.3C1030.0 -21.7 1038.0 -19.4 1046.5 -21.0C1049.0 -21.4 1051.4 -22.2 1053.4 -23.7C1056.0 -25.6 1057.4 -28.4 1059.1 -31.1L1087.0 -31.1C1086.6 -30.0 1086.0 -28.9 1085.5 -27.8C1084.6 -25.6 1083.8 -23.4 1082.7 -21.4C1074.1 -5.9 1059.3 1.0 1042.0 1.3C1032.6 1.4 1023.3 -0.2 1015.1 -5.0C998.6 -14.6 992.2 -34.9 993.2 -53.0C993.5 -57.7 993.8 -62.4 994.9 -66.9C1000.6 -91.4 1019.0 -104.5 1043.9 -103.4C1067.7 -102.4 1082.1 -89.6 1086.5 -66.3C1087.5 -61.3 1088.2 -52.9 1087.5 -47.8C1087.4 -46.9 1087.1 -45.9 1087.0 -45.0ZM1021.8 -62.3L1059.8 -62.3C1059.3 -67.0 1058.8 -71.8 1056.3 -75.9C1052.3 -82.3 1044.4 -84.3 1037.4 -83.0C1035.6 -82.7 1033.8 -82.3 1032.1 -81.4C1029.7 -80.2 1027.4 -78.0 1025.9 -75.7C1023.2 -71.7 1022.5 -67.0 1021.8 -62.3Z"],["B",11,1157,1264,"M1156.5 -1.0L1156.5 -134.2C1169.5 -134.3 1182.5 -134.2 1195.4 -134.2C1200.3 -134.2 1205.1 -134.2 1210.0 -134.2C1222.4 -134.2 1234.3 -133.7 1245.1 -126.8C1249.4 -124.1 1253.0 -120.6 1255.4 -116.2C1258.3 -110.9 1259.7 -104.8 1259.4 -98.8C1259.0 -90.2 1255.9 -81.5 1249.3 -75.7C1247.3 -74.0 1245.1 -72.7 1243.0 -71.3C1245.5 -70.0 1248.1 -68.8 1250.4 -67.2C1258.2 -61.4 1262.6 -52.4 1263.3 -42.8C1263.8 -34.5 1261.5 -26.0 1256.8 -19.1C1249.5 -8.6 1237.4 -3.0 1225.0 -1.4C1220.3 -0.9 1215.7 -1.0 1211.0 -1.0C1205.7 -1.0 1200.3 -1.0 1195.0 -1.0C1182.2 -1.0 1169.4 -1.0 1156.5 -1.0ZM1185.2 -111.8L1185.2 -81.8C1190.7 -81.8 1196.1 -81.8 1201.6 -81.8C1207.7 -81.8 1214.7 -81.1 1220.6 -82.9C1225.6 -84.5 1229.2 -88.1 1230.4 -93.3C1231.1 -96.2 1230.9 -99.3 1229.9 -102.1C1226.1 -113.3 1212.3 -111.8 1202.9 -111.8C1197.0 -111.8 1191.1 -111.8 1185.2 -111.8ZM1185.2 -59.3L1185.2 -23.4C1191.4 -23.3 1197.6 -23.3 1203.8 -23.3C1207.9 -23.3 1212.2 -23.1 1216.3 -23.6C1226.7 -24.9 1233.4 -30.3 1233.5 -41.3C1233.6 -50.3 1228.9 -56.1 1220.2 -58.3C1214.9 -59.6 1209.2 -59.3 1203.7 -59.3C1197.6 -59.3 1191.4 -59.3 1185.2 -59.3Z"],["e",12,1278,1373,"M1372.3 -45.0L1305.8 -45.0C1306.5 -38.5 1307.1 -33.3 1311.0 -27.8C1315.9 -21.1 1324.4 -19.4 1332.1 -21.1C1334.1 -21.5 1335.9 -22.1 1337.6 -23.3C1340.5 -25.3 1342.0 -28.2 1343.8 -31.1L1371.3 -31.1C1370.8 -29.8 1370.5 -28.4 1370.0 -27.0C1368.0 -21.4 1364.6 -16.1 1360.5 -11.9C1352.4 -3.3 1340.6 0.7 1329.0 1.2C1290.3 3.0 1273.4 -27.0 1278.8 -62.3C1280.7 -74.5 1286.3 -86.7 1296.4 -94.4C1310.2 -104.9 1333.4 -106.3 1348.8 -98.9C1356.1 -95.4 1362.3 -89.2 1366.1 -82.1C1372.4 -70.1 1372.7 -58.2 1372.3 -45.0ZM1344.6 -62.3C1343.9 -67.2 1343.6 -72.1 1340.8 -76.3C1334.3 -86.0 1318.0 -85.7 1311.3 -76.5C1308.2 -72.3 1307.4 -67.2 1306.3 -62.3L1344.6 -62.3Z"],["s",13,1386,1474,"M1385.0 -31.3L1412.0 -31.3C1413.3 -28.7 1414.4 -26.1 1416.4 -24.0C1418.5 -21.9 1421.2 -20.4 1424.1 -19.6C1429.1 -18.3 1438.9 -18.0 1442.8 -22.0C1444.3 -23.6 1444.9 -25.9 1445.0 -28.0C1445.0 -30.2 1444.5 -32.3 1443.0 -34.0C1439.6 -37.9 1431.4 -39.5 1426.6 -40.7C1416.5 -43.2 1402.4 -47.3 1395.0 -54.9C1391.8 -58.2 1389.9 -62.4 1389.1 -66.8C1388.3 -71.7 1388.4 -76.9 1389.8 -81.7C1394.6 -97.7 1411.8 -103.0 1426.8 -103.4C1436.1 -103.7 1445.7 -102.6 1454.0 -98.3C1458.4 -96.1 1462.5 -92.6 1465.4 -88.7C1467.7 -85.5 1469.4 -81.6 1470.2 -77.8C1470.5 -76.3 1470.7 -74.7 1470.9 -73.3L1444.5 -73.3C1443.5 -75.5 1442.7 -77.8 1441.0 -79.6C1435.5 -85.1 1417.4 -86.6 1416.1 -76.5C1415.9 -74.8 1416.1 -73.1 1417.0 -71.7C1419.7 -67.6 1430.1 -65.7 1434.7 -64.5C1438.8 -63.4 1442.8 -62.5 1446.8 -61.1C1452.0 -59.4 1457.1 -57.2 1461.6 -54.1C1465.2 -51.8 1468.6 -48.8 1470.6 -44.9C1472.3 -41.5 1473.1 -37.6 1473.4 -33.8C1473.8 -27.7 1472.9 -21.4 1469.8 -16.0C1466.9 -11.0 1462.4 -6.8 1457.2 -4.2C1440.3 4.5 1408.3 3.7 1394.4 -10.6C1390.1 -15.0 1386.8 -21.0 1385.6 -27.1C1385.3 -28.5 1385.2 -29.9 1385.0 -31.3Z"],["t",14,1481,1544,"M1496.0 -80.3L1480.7 -80.3L1480.7 -101.2L1496.2 -101.2L1496.2 -128.3L1523.9 -128.3L1523.9 -101.3L1543.6 -101.3L1543.6 -80.2L1524.0 -80.2C1523.8 -68.6 1523.9 -57.0 1523.9 -45.4C1523.9 -41.9 1523.9 -38.4 1523.9 -34.9C1523.9 -32.8 1523.8 -30.6 1524.1 -28.4C1524.3 -26.5 1524.7 -24.4 1526.2 -23.0C1529.5 -19.5 1536.4 -20.4 1540.7 -20.5L1540.7 -1.5C1534.4 0.0 1530.5 0.4 1524.0 0.4C1512.5 0.5 1501.9 -2.1 1497.9 -14.3C1495.3 -22.4 1496.2 -31.8 1496.2 -40.2C1496.2 -53.5 1496.4 -66.9 1496.0 -80.3Z"]]];
const LETTER_TEXT = 'Unwavering Base,\nToward the Best';
const REF_SIZE = 191.4;               // 레터링 원본의 글자 크기(px)

const DEFAULTS = {
  canvas: { w: 1920, h: 1080 },
  layers: { bg: true, text: true, blur: true },
  bg: { transparent: false, type: 'solid', c1: '#ffffff', c2: '#e3fbef', c3: '#d5f6ff', angle: 135, media: null, fit: 'cover', opacity: 100 },
  text: { content: LETTER_TEXT, font: 'lettering', custom: 'Acumin Pro', google: 'Noto Sans KR', file: null, align: 'center', weight: 700, size: 142, track: 0, lead: 1.13, y: 0, color: '#000000' },
  motion: { order: 'line', dir: 'right', line: 1.6, gap: .15, lead: .3, rest: .6, fade: 0, speed: 1, ease: 50 },
  blur: { amount: 8, area: 22, feather: 90, c1: '#1c3a12', c2: '#55993f', c3: '#7cf0e2', color: 100, glow: 0, trail: 100 },
};

const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const mix = (a, b, p) => a + (b - a) * p;
const merge = (a, b) => { const o = { ...a }; for (const k in b || {}) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' ? merge(a[k], b[k]) : b[k]; return o; };
const rgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

// 0 = 등속, 50 = sine.inOut(GSAP과 같은 식), 100 = 더 깊은 가감속. 어느 값에서도 양 끝 속도는 부드럽게 이어집니다
const sine = x => .5 - .5 * Math.cos(Math.PI * x);
const cubic = x => x < .5 ? 4 * x * x * x : 1 - (2 - 2 * x) ** 3 / 2;
const ease = (x, e) => { if (x <= 0) return 0; if (x >= 1) return 1; return e <= .5 ? mix(x, sine(x), e * 2) : mix(sine(x), cubic(x), e * 2 - 1); };

const VS = `#version 300 es
out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const FS_BLUR = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D t;uniform vec2 d;uniform float s,l;
void main(){float w=0.;vec2 c=vec2(0);int r=int(ceil(s*3.));for(int i=-r;i<=r;i++){float g=exp(-float(i*i)/(2.*s*s));c+=g*textureLod(t,v+d*float(i),l).rg;w+=g;}o=vec4(c/w,0.,1.);}`;
/* 같은 자리에 겹친 네 텍스트: 선명한 검정 / 선명한 컬러 / 약한 블러 / 강한 블러.
   중심에서는 검정이 완전히 빠지고, 약한 블러가 글자 형태를, 그 뒤의 강한 블러가 번짐을 맡습니다. */
const FS_MAIN = `#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D sharp,weak,strong,wide;uniform vec3 ink,c1,c2,c3;uniform vec2 res;
uniform vec3 row;uniform float alpha,cx,flat_,sl,sr,gate,glow,tone,showText,showBlur;
float s5(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
void main(){
  vec2 p=gl_FragCoord.xy/res;
  vec2 s0=textureLod(sharp,p,0.).rg;
  float X=gl_FragCoord.x-cx,d=max(abs(X)-flat_,0.)/(X<0.?sl:sr);
  float u=gate*exp(-.5*d*d)*showBlur;u=max(0.,u-.004)/.996;
  if(p.y<row.y||p.y>row.z)u=0.;
  if(u<=0.){float a=min(1.,s0.r+s0.g)*alpha*showText;o=vec4(ink*a,a);return;}
  vec2 on=row.x>1.5?vec2(1.):vec2(1.-row.x,row.x);   // 짝수 줄과 홀수 줄은 다른 채널에 있어, 한 줄의 번짐이 옆 줄에 닿지 않습니다
  float m0=min(1.,dot(s0,on)),rest=dot(s0,1.-on)*showText,m1=min(1.,dot(textureLod(weak,p,0.).rg,on)),m2=min(1.,dot(textureLod(strong,p,0.).rg,on));
  float a1=s5(0.,.3,u),a2=s5(.08,.6,u),a3=s5(.06,.8,u);
  m2=1.-pow(1.-m2,1.9);
  vec3 body=u<.5?mix(ink,c1,smoothstep(0.,1.,u*2.)*.5+u):mix(c1,c2,(u-.5)*2.);
  vec3 k1=mix(ink,body,tone);
  vec3 k2=mix(ink,mix(c3,body,s5(.08,.55,m1)),tone);
  vec3 k3=mix(ink,c3,tone);
  float w0=m0*(1.-a1)*showText,w1=m0*max(0.,a1-a2),w2=m1*a2;
  vec4 q=vec4(ink,1.)*w0+vec4(k1,1.)*w1+vec4(k2,1.)*w2;
  q+=vec4(k3,1.)*(m2*a3*.9*(1.-q.a));
  if(glow>0.){float g=clamp(dot(textureLod(wide,p,0.).rg,on)*1.3*glow*u,0.,1.)*(1.-q.a);q+=vec4(mix(ink,c3,tone),1.)*g;}
  float n=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  if(q.a>.004&&q.a<.996)q.a=clamp(q.a+n,0.,1.);
  q=min(q,vec4(q.a));o=(vec4(ink,1.)*rest+q*(1.-rest))*alpha;}`;

class BlurText {
  get W() { return this.cfg.canvas.w; }
  get H() { return this.cfg.canvas.h; }
  constructor(host, cfg, opt = {}) {
    this.cfg = merge(DEFAULTS, cfg); this.host = host; this.opt = opt;
    this.time = 0; this.cycle = 0; this.loop = opt.loop !== false; this.playing = false;
    this.cGl = document.createElement('canvas'); this.cGl.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    this.mask = document.createElement('canvas'); this.xMask = this.mask.getContext('2d', { willReadFrequently: true });
    if (host) {
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.style.overflow = 'hidden';
      this.bg = document.createElement('div'); this.bg.dataset.layer = 'background'; this.bg.style.cssText = 'position:absolute;inset:0';
      this.box = document.createElement('div'); this.box.style.cssText = 'position:absolute;contain:strict';
      this.cGl.dataset.layer = 'typography-blur';
      this.box.append(this.cGl); host.append(this.bg, this.box);
      this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host);
    }
    this.initGL(); this.build(); this.resize(); this.set(this.cfg);
  }

  /* ---------- 설정 ---------- */
  set(cfg) {
    const old = this.cfg; this.cfg = merge(DEFAULTS, cfg);
    const j = JSON.stringify, d = (a, b) => j(a) !== j(b);
    if (!this.ready || d(old.text, this.cfg.text) || old.blur.amount !== this.cfg.blur.amount) this.dirty = true;
    this.ready = true; this.colors = null; const size = d(old.canvas, this.cfg.canvas);
    this.build();
    if (this.host) this.paintBg();
    if (size) { this.pw = 0; this.resize(); }
    const f = this.cfg.text;
    const key = [f.font, f.custom, f.google, f.weight, f.file && f.file.name, f.content].join('|');
    if (key !== this.fontKey) { this.fontKey = key; this.loadFont(); }
    if (!this.playing) this.draw();
  }
  async loadFont() {
    const f = this.cfg.text; if (f.font === 'lettering') return;
    const key = this.fontKey;
    try {
      if (f.font === 'file' && f.file) {
        const b = atob(f.file.data.split(',')[1]), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
        const face = new FontFace('BlurTextUpload', a.buffer, { weight: '1 1000' }); await face.load();
        for (const x of [...document.fonts]) if (x.family.replace(/"/g, '') === 'BlurTextUpload') document.fonts.delete(x);
        document.fonts.add(face);
      } else await document.fonts.load(this.fontCss(f.size), f.content);
    } catch (e) { this.onfont && this.onfont(e); }
    if (key === this.fontKey) { this.dirty = true; this.build(); this.onbuild && this.onbuild(); if (!this.playing) this.draw(); }
  }
  fontCss(px) {
    const f = this.cfg.text, n = f.font === 'file' ? 'BlurTextUpload' : f.font === 'custom' ? f.custom : f.font === 'google' ? f.google : f.font;
    return `${f.weight} ${px}px "${String(n).replace(/["\\]/g, '')}", Roboto, Pretendard, "Noto Sans KR", sans-serif`;
  }
  paintBg() {
    const b = this.cfg.bg, el = this.bg, on = this.cfg.layers.bg && !b.transparent;
    el.style.display = on ? '' : 'none';
    el.style.background = b.type === 'linear' ? `linear-gradient(${b.angle}deg,${b.c1},${b.c2},${b.c3})` : b.type === 'radial' ? `radial-gradient(circle farthest-corner,${b.c1},${b.c2},${b.c3})` : b.c1;
    const src = b.media && b.media.url;
    if (src !== this.mediaSrc) {
      this.mediaSrc = src; el.textContent = ''; this.media = null;
      if (src) {
        const m = document.createElement(b.media.kind === 'video' ? 'video' : 'img');
        if (b.media.kind === 'video') { m.muted = m.loop = m.autoplay = m.playsInline = true; }
        else m.alt = '';
        m.src = src; el.append(m); this.media = m;
      }
    }
    if (this.media) this.media.style.cssText = `position:absolute;inset:0;width:100%;height:100%;object-fit:${b.fit};opacity:${b.opacity / 100}`;
  }

  /* ---------- 타임라인: 시각 → 위치 ----------
     시작 대기 → (한 줄 통과 → 쉼)을 반복 → 끝 대기. 통과 시간은 블러가 실제로 글자에 닿아 있는 시간입니다. */
  build() {
    const m = this.cfg.motion, n = this.lines = this.cfg.text.content.split('\n').length, W = Array.from({ length: n }, (_, i) => this.lineWidth(i));
    this.widths = W; this.blockW = Math.max(0, ...W);
    const pass = (line, half, mid, left) => {
      const w = { line, half, mid, sign: left ? -1 : 1, dur: m.line * 1.4, a: 0, b: 0, start: -half - this.reachX(0), end: half + this.reachX(3 * half / m.line) };
      for (let k = 0; k < 6; k++) { [w.a, w.b] = this.touch(w); w.dur *= m.line / Math.max(.001, w.b - w.a); }
      [w.a, w.b] = this.touch(w); return w;
    };
    const L = m.dir === 'left', Z = m.dir === 'zigzag';
    if (m.order === 'together') this.sweeps = this.blockW ? (Z ? [false, true] : [L]).map(l => pass(-1, this.blockW / 2, 0, l)) : [];
    else this.sweeps = W.map((w, i) => [w, i]).filter(x => x[0]).map(([w, i], k) => pass(i, w / 2, this.lineMid(i), Z ? k % 2 === 1 : L));
    let t = m.fade + m.lead;
    this.sweeps.forEach((w, i) => { if (i) t += m.gap; w.t0 = t - w.a; w.from = t; w.to = t += m.line; });
    this.duration = Math.max(.2, t + m.rest + m.fade); this.restTime = 0;
  }
  reachX(v) { const B = this.band({ x: 0, v }); return B.flat + 3.33 * Math.max(B.sl, B.sr); }
  sweepX(w, t) { return mix(w.start, w.end, ease(t / w.dur, this.cfg.motion.ease / 100 * .8)); }
  touch(w) {      // 블러가 글자에 처음 닿는 시각과 완전히 벗어나는 시각
    const N = 400, hit = t => { const q = w.dur / 2000, x = this.sweepX(w, t), B = this.band({ x, v: (this.sweepX(w, t + q) - this.sweepX(w, t - q)) / (2 * q) }); return x + B.flat + 2.5 * B.sr > -w.half && x - B.flat - 2.5 * B.sl < w.half; };
    let i = 0, j = N; while (i < N && !hit(i / N * w.dur)) i++; while (j > i && !hit(j / N * w.dur)) j--; return [i / N * w.dur, j / N * w.dur];
  }
  state(t) {
    const f = this.cfg.motion.fade, q = x => { x = clamp(x); return x * x * (3 - 2 * x); };
    const alpha = f > 0 ? q(t / f) * q((this.duration - t) / f) : 1;
    for (const w of this.sweeps) if (t >= w.from && t <= w.to) {
      const d = w.dur / 2000, u = t - w.t0;
      return { alpha, pass: w, x: w.mid + w.sign * this.sweepX(w, u), v: w.sign * (this.sweepX(w, u + d) - this.sweepX(w, u - d)) / (2 * d) };
    }
    return { alpha, pass: null, x: 0, v: 0 };
  }

  /* ---------- 텍스트 ---------- */
  lettering() { const f = this.cfg.text; return f.font === 'lettering' && f.content === LETTER_TEXT; }
  lineWidth(i) {
    const f = this.cfg.text;
    if (this.lettering()) { const L = LETTERS[i]; return (L[L.length - 1][3] - L[0][2]) * f.size / REF_SIZE + L[L.length - 1][1] * f.track; }
    const c = this.xMask, s = f.content.split('\n')[i]; c.font = this.fontCss(f.size); return s.trim() ? Math.max(1, c.measureText(s).width + Math.max(0, [...s].length - 1) * f.track) : 0;
  }
  lineMid(i) { const a = this.cfg.text.align, d = (this.blockW - this.widths[i]) / 2; return a === 'left' ? -d : a === 'right' ? d : 0; }
  baseline(i) { const f = this.cfg.text, gap = f.lead * f.size; return f.size * .72 - ((this.lines - 1) * gap + f.size * .72) / 2 + f.y + i * gap; }
  drawText(c, odd) {   // 중앙 원점, 디자인 px 단위. odd: 0 짝수 줄만, 1 홀수 줄만, 없으면 전부
    const f = this.cfg.text; c.fillStyle = f.color;
    const lines = f.content.split('\n'), gap = f.lead * f.size, base0 = f.size * .72 - ((lines.length - 1) * gap + f.size * .72) / 2 + f.y;
    if (this.lettering()) {
      const q = f.size / REF_SIZE;
      LETTERS.forEach((L, i) => {
        if (odd !== undefined && i % 2 !== odd) return;
        const x0 = L[0][2], x1 = L[L.length - 1][3], cnt = L[L.length - 1][1], w = (x1 - x0) * q + cnt * f.track;
        for (const g of L) {
          c.save(); c.translate(this.lineMid(i) - w / 2 + g[1] * f.track - x0 * q, base0 + i * gap); c.scale(q, q);
          c.fill(g.path || (g.path = new Path2D(g[4])), 'evenodd'); c.restore();
        }
      });
      return;
    }
    c.font = this.fontCss(f.size); c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    lines.forEach((s, i) => {
      if (odd !== undefined && i % 2 !== odd) return;
      const ch = [...s], full = c.measureText(s).width, w = full + Math.max(0, ch.length - 1) * f.track, y = base0 + i * gap, mid = this.lineMid(i);
      if (!f.track) { c.fillText(s, mid - full / 2, y); return; }
      let pre = ''; ch.forEach((k, j) => { pre += k; c.fillText(k, mid - w / 2 + c.measureText(pre).width - c.measureText(k).width + j * f.track, y); });
    });
  }

  /* ---------- WebGL 블러 ---------- */
  initGL() {
    const gl = this.gl = this.cGl.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!this.opt.width });
    if (!gl) { this.noGL = true; return; }
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
    const pr = fs => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
    this.pBlur = pr(FS_BLUR); this.pMain = pr(FS_MAIN); gl.bindVertexArray(gl.createVertexArray());
    const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
    this.t0 = tex(); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    this.lv = [0, 1, 2].map(() => ({ a: tex(), b: tex(), fa: gl.createFramebuffer(), fb: gl.createFramebuffer() }));
    gl.disable(gl.BLEND); this.colors = null;
    if (!this.bound) {
      this.bound = true;
      this.cGl.addEventListener('webglcontextlost', e => { e.preventDefault(); this.noGL = true; });
      this.cGl.addEventListener('webglcontextrestored', () => { this.noGL = false; this.initGL(); this.dirty = true; if (!this.playing) this.draw(); });
    }
  }
  raster() {      // 텍스트나 블러 강도가 바뀔 때만 실행. 재생 중에는 호출되지 않습니다
    this.dirty = false; this.rasters = (this.rasters || 0) + 1;
    const { mask, xMask: c, k } = this, w = this.pw, h = this.ph, f = this.cfg.text, A = this.cfg.blur.amount;
    mask.width = w; mask.height = h;
    const lines = f.content.split('\n').length; this.reach = ((lines - 1) * f.lead + 1.9) * f.size / 2 + Math.abs(f.y) + 3 * Math.max(A, 34);
    if (this.noGL) return;
    const gl = this.gl, { p, u } = this.pBlur;
    const two = new Uint8Array(w * h * 2);
    for (const o of [0, 1]) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.setTransform(k, 0, 0, k, w / 2, h / 2); this.drawText(c, o); const px = c.getImageData(0, 0, w, h).data; for (let i = o, j = 3; i < two.length; i += 2, j += 4) two[i] = px[j]; }
    gl.activeTexture(gl.TEXTURE0); gl.disable(gl.SCISSOR_TEST); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.bindTexture(gl.TEXTURE_2D, this.t0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, w, h, 0, gl.RG, gl.UNSIGNED_BYTE, two); gl.generateMipmap(gl.TEXTURE_2D); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.useProgram(p); gl.uniform1i(u.t, 0);
    [A * .5, A, 34].forEach((sg, i) => {
      const L = this.lv[i]; sg = Math.max(sg * k, .25);
      const ds = Math.max(1, sg / 4), lw = Math.max(8, Math.round(w / ds)), lh = Math.max(8, Math.round(h / ds));
      for (const [t, fb] of [[L.a, L.fa], [L.b, L.fb]]) { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, lw, lh, 0, gl.RG, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); }
      gl.viewport(0, 0, lw, lh); gl.uniform1f(u.s, sg / ds);
      gl.bindFramebuffer(gl.FRAMEBUFFER, L.fb); gl.bindTexture(gl.TEXTURE_2D, this.t0); gl.uniform1f(u.l, Math.log2(ds)); gl.uniform2f(u.d, 1 / lw, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, L.fa); gl.bindTexture(gl.TEXTURE_2D, L.b); gl.uniform1f(u.l, 0); gl.uniform2f(u.d, 0, 1 / lh); gl.drawArrays(gl.TRIANGLES, 0, 3);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(this.pMain.p); [this.t0, ...this.lv.map(l => l.a)].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(this.pMain.u[['sharp', 'weak', 'strong', 'wide'][i]], i); });
    gl.uniform2f(this.pMain.u.res, w, h); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); this.empty = true;
  }
  // 마스크: 가운데는 평평하고 양쪽은 Gaussian. 잔상은 진행 방향 뒤쪽 폭만 넓히므로 중심은 항상 진행 위치에 있습니다
  band(S) {
    const b = this.cfg.blur, half = b.area / 100 * this.W / 2, f = b.feather / 100, flat = half * (1 - f), sg = Math.max(half * f / 2.2, 1.5), tail = Math.min(Math.abs(S.v) * b.trail / 1000, this.W) * .6;
    return { x: this.W / 2 + S.x, flat, sl: Math.hypot(sg, S.v > 0 ? tail : 0), sr: Math.hypot(sg, S.v < 0 ? tail : 0) };
  }
  drawType(S) {   // 프레임마다 하는 일: 숫자 몇 개를 넘기고 글자가 있는 영역만 한 번 그림
    const gl = this.gl, u = this.pMain.u, { blur: b, layers: l } = this.cfg, k = this.k;
    if (S.alpha <= 0 || (!l.text && !l.blur)) { if (!this.empty) { gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT); this.empty = true; } return; }
    if (!this.colors) {
      this.colors = true; gl.uniform3fv(u.ink, rgb(this.cfg.text.color)); gl.uniform3fv(u.c1, rgb(b.c1)); gl.uniform3fv(u.c2, rgb(b.c2)); gl.uniform3fv(u.c3, rgb(b.c3));
      gl.uniform1f(u.glow, b.glow / 100); gl.uniform1f(u.tone, b.color / 100); gl.uniform1f(u.showText, l.text ? 1 : 0); gl.uniform1f(u.showBlur, l.blur ? 1 : 0);
    }
    const B = this.band(S);
    gl.uniform1f(u.alpha, S.alpha); gl.uniform1f(u.gate, S.pass ? 1 : 0);
    if (S.pass) {
      const i = S.pass.line, f = this.cfg.text, H = this.H;
      if (i < 0) gl.uniform3f(u.row, 2, -1, 2);
      else { const y = this.baseline(i) - f.size * .33, g = Math.max(f.lead, .9) * f.size; gl.uniform3f(u.row, i % 2, .5 - (y + g) / H, .5 - (y - g) / H); }
    }
    gl.uniform1f(u.cx, B.x * k); gl.uniform1f(u.flat_, B.flat * k); gl.uniform1f(u.sl, B.sl * k); gl.uniform1f(u.sr, B.sr * k);
    gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT); this.empty = false;
    const r = Math.min(this.ph / 2, Math.ceil(this.reach * k + 4)); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, Math.floor(this.ph / 2 - r), this.pw, Math.ceil(r * 2));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* ---------- 그리기 ---------- */
  resize() {
    const { W, H } = this; let w, h;
    if (this.host) {
      const r = this.host.getBoundingClientRect(), rw = r.width || 960, rh = r.height || rw * H / W; if (!r.width && this.pw) return;
      const f = Math.min(rw / W, rh / H); w = W * f; h = H * f;
      this.box.style.cssText = `position:absolute;left:${Math.round((rw - w) / 2)}px;top:${Math.round((rh - h) / 2)}px;width:${w}px;height:${h}px`;
      const d = Math.min(window.devicePixelRatio || 1, 2) * (this.quality || 1), z = Math.min(d, 3840 / Math.max(w, h)); w = Math.round(w * z); h = Math.round(w * H / W);
    } else { w = this.opt.width; h = Math.round(w * H / W); }
    if (w === this.pw && h === this.ph) { if (this.host && !this.playing) this.draw(); return; }
    this.pw = w; this.ph = h; this.k = w / W; this.cGl.width = w; this.cGl.height = h;
    this.dirty = true; if (!this.playing) this.draw();
  }
  draw(t = this.time) {
    if (this.dirty) this.raster();
    const S = this.last = this.state(t);
    if (!this.noGL) return this.drawType(S);
    const c = this.xMask; if (this.host && !this.mask.parentNode) { this.mask.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; this.box.prepend(this.mask); }
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.pw, this.ph); if (this.cfg.layers.text) { c.globalAlpha = S.alpha; c.setTransform(this.k, 0, 0, this.k, this.pw / 2, this.ph / 2); this.drawText(c); c.globalAlpha = 1; }
  }
  // 내보내기: 배경과 글자를 한 장에 합칩니다
  composite(x, media) {
    const w = this.pw, h = this.ph, b = this.cfg.bg; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h);
    if (this.cfg.layers.bg && !b.transparent) {
      let f = b.c1;
      if (b.type === 'linear') { const a = b.angle * Math.PI / 180, l = (Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a))) / 2, dx = Math.sin(a) * l, dy = -Math.cos(a) * l; f = x.createLinearGradient(w / 2 - dx, h / 2 - dy, w / 2 + dx, h / 2 + dy); }
      if (b.type === 'radial') f = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) / 2);
      if (b.type !== 'solid') [b.c1, b.c2, b.c3].forEach((q, i) => f.addColorStop(i / 2, q));
      x.fillStyle = f; x.fillRect(0, 0, w, h);
      if (media) { const mw = media.videoWidth || media.naturalWidth, mh = media.videoHeight || media.naturalHeight; if (mw) { const s = Math[b.fit === 'cover' ? 'max' : 'min'](w / mw, h / mh); x.globalAlpha = b.opacity / 100; x.drawImage(media, (w - mw * s) / 2, (h - mh * s) / 2, mw * s, mh * s); x.globalAlpha = 1; } }
    }
    x.drawImage(this.noGL ? this.mask : this.cGl, 0, 0);
  }

  /* ---------- 재생 ---------- */
  play() {
    if (this.playing) return; if (this.time >= this.duration) { this.time = 0; }
    this.playing = true; let prev = null, slow = 0, seen = 0;
    const tick = now => {
      if (!this.playing) return;
      if (prev !== null) {
        const dt = now - prev; this.time += Math.min(dt, 250) / 1000 * this.cfg.motion.speed;   // 프레임 수가 아니라 실제 경과 시간
        this.dt = this.dt ? this.dt * .95 + dt * .05 : dt; if (dt < 250) { seen++; if (dt > 24) slow++; }
      }
      prev = now;
      if (this.time >= this.duration) {
        if (!this.loop) { this.time = this.duration; this.playing = false; }
        else {
          this.time %= this.duration; this.cycle++;
          // 느린 기기: 블러가 없는 반복 지점에서만 해상도를 한 단계 낮춤
          if (this.host && seen > 60 && slow / seen > .3 && (this.quality || 1) > .5) { this.quality = (this.quality || 1) * .75; this.resize(); }
          slow = seen = 0;
        }
      }
      this.draw(); this.onframe && this.onframe(this);
      if (this.playing) this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
  pause() { this.playing = false; cancelAnimationFrame(this.raf); }
  seek(t) { this.time = clamp(t, 0, this.duration); this.draw(); this.onframe && this.onframe(this); }
  destroy() { this.pause(); this.ro && this.ro.disconnect(); const e = this.gl && this.gl.getExtension('WEBGL_lose_context'); e && e.loseContext(); this.box && this.box.remove(); this.bg && this.bg.remove(); }
}
Object.assign(BlurText, { DEFAULTS, LETTER_TEXT, merge });
window.BlurText = BlurText;
})();
