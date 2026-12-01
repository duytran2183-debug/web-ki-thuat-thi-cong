/* =========================================================================
   data/theory.js – Dữ liệu lý thuyết (biến toàn cục THEORY_DATA)
   Nạp bằng thẻ <script>, không dùng fetch, chạy được qua file:///.
   Nguồn: Slide KTTC1 Ch1–6, Ch8–10 của bộ môn; Chương 7 lấy từ Giáo trình
   Kỹ thuật thi công tập 1 (Đỗ Đình Đức, Lê Kiều, 2004) mục 8.2–8.7;
   TCVN 4453:1995; TCVN 4447:2012 (bản hiện hành của TCVN 4447-1987 mà slide dẫn).
   Quy ước khi nguồn lệch nhau: slide khác TCVN thì theo TCVN (ghi chú giá trị slide);
   giáo trình khác slide (không có TCVN) thì theo slide (ghi chú giáo trình).
   Định dạng dữ liệu: xem chú thích đầu file app.js.
   ========================================================================= */
const THEORY_DATA = [
/* ===================================================================
     CHƯƠNG 1. ĐẤT VÀ CÔNG TÁC ĐẤT – nguồn: Slide KTTC1 Ch1
     =================================================================== */
  {
    id: 'c1',
    number: 1,
    title: 'Đất và công tác đất',
    source: 'Slide KTTC1 Ch1',
    summary: 'Phân loại công trình đất, các loại công tác đất, tính chất kỹ thuật của đất (trọng lượng riêng, độ ẩm, độ dốc tự nhiên, độ tơi xốp, lưu tốc cho phép) và phân cấp đất.',
    lessons: [
      {
        id: 'c1.1',
        title: '1.1. Các loại công trình đất và công tác đất',
        sections: [
          {
            id: 'c1.1.1',
            title: 'Phân loại công trình đất',
            source: 'Slide Ch1 tr.2',
            blocks: [
              {
                type: 'compare',
                title: 'Hai cách phân loại công trình đất',
                head: ['Tiêu chí phân loại', 'Loại', 'Đặc điểm'],
                rows: [
                  ['Theo độ bền công trình', 'Công trình vĩnh cửu', 'Có thời gian sử dụng lâu dài'],
                  ['Theo độ bền công trình', 'Công trình tạm thời', 'Chỉ phục vụ trong thời gian thi công'],
                  ['Theo hình dạng công trình', 'Công trình chạy dài', 'Kéo dài theo tuyến (kênh, mương, đê, đường...)'],
                  ['Theo hình dạng công trình', 'Công trình tập trung', 'Tập trung trên một khu vực (hố móng, mặt bằng...)']
                ]
              }
            ]
          },
          {
            id: 'c1.1.2',
            title: 'Các loại công tác đất',
            source: 'Slide Ch1 tr.3',
            blocks: [
              {
                type: 'table',
                title: 'Năm loại công tác đất',
                head: ['Công tác', 'Định nghĩa', 'Ghi chú'],
                rows: [
                  ['Đào', 'Hạ độ cao mặt đất tự nhiên xuống độ cao thiết kế', 'Thể tích đất đào ký hiệu V+'],
                  ['Đắp', 'Nâng độ cao mặt đất tự nhiên lên độ cao thiết kế', 'Thể tích đất đắp ký hiệu V−'],
                  ['San', 'Làm phẳng một diện tích đất', 'San bao gồm cả đào và đắp'],
                  ['Hớt (bóc)', 'Lấy lớp đất không sử dụng ở trên', ''],
                  ['Lấp', 'Làm cho chỗ đất trũng cao bằng khu vực xung quanh', 'Phụ thuộc độ cao tự nhiên của khu vực xung quanh']
                ]
              },
              {
                type: 'exam',
                html: 'Phân biệt <b>lấp</b> và <b>đắp</b>: đắp nâng lên tới <b>độ cao thiết kế</b>; lấp làm chỗ trũng cao bằng <b>khu vực xung quanh</b>. San gồm cả đào và đắp.'
              }
            ]
          }
        ]
      },
      {
        id: 'c1.2',
        title: '1.2. Tính chất kỹ thuật của đất',
        sections: [
          {
            id: 'c1.2.1',
            title: 'Trọng lượng riêng và độ ẩm',
            source: 'Slide Ch1 tr.4',
            blocks: [
              {
                type: 'concept',
                title: 'Khái niệm',
                html: '<p>Đất là một môi trường phức tạp có nhiều yếu tố ảnh hưởng (cơ, lý, hóa).</p><ul><li><b>Trọng lượng riêng</b>: trọng lượng của một đơn vị thể tích đất ở trạng thái tự nhiên.</li><li><b>Độ ẩm</b>: tỷ lệ % của nước chứa trong một đơn vị thể tích đất, ký hiệu W. Độ ẩm ảnh hưởng lớn đến quá trình đầm đất, mỗi loại đất có một độ ẩm thích hợp.</li></ul>'
              },
              {
                type: 'formula',
                title: 'Trọng lượng riêng của đất',
                tex: '\\gamma = \\frac{G}{V}',
                symbols: [
                  ['\\gamma', 'Trọng lượng riêng của đất ở trạng thái tự nhiên', 'kG/cm³ (theo slide)'],
                  ['G', 'Trọng lượng mẫu đất', 'kG'],
                  ['V', 'Thể tích mẫu đất ở trạng thái tự nhiên', 'cm³']
                ]
              },
              {
                type: 'formula',
                title: 'Độ ẩm của đất',
                tex: 'W = \\frac{G - G_0}{G_0}\\cdot 100\\%',
                symbols: [
                  ['G', 'Trọng lượng mẫu đất tự nhiên (ẩm)', 'g, kG'],
                  ['G_0', 'Trọng lượng mẫu đất sau khi sấy khô', 'g, kG']
                ],
                html: 'Mẫu số là trọng lượng đất <b>khô</b> $G_0$, không phải trọng lượng đất ướt.'
              },
              {
                type: 'table',
                title: 'Phân loại đất theo độ ẩm',
                head: ['Loại đất', 'Độ ẩm W'],
                rows: [
                  ['Đất khô', 'W < 5%'],
                  ['Đất ẩm', 'W = 5% – 30%'],
                  ['Đất ướt', 'W > 30%']
                ]
              }
            ]
          },
          {
            id: 'c1.2.2',
            title: 'Độ dốc tự nhiên và chiều sâu đào không cần chống',
            source: 'Slide Ch1 tr.5–7',
            blocks: [
              {
                type: 'concept',
                title: 'Độ dốc tự nhiên',
                html: '<p>Là góc nội ma sát lớn nhất của mái dốc khi đào hay đắp mà không gây sụt lở đất. Ký hiệu là $i$. Độ dốc mái được ghi dưới dạng tỉ lệ $1:m$ với $m = B/H$ ($B$ là hình chiếu ngang của mái, $H$ là chiều sâu).</p>'
              },
              {
                type: 'table',
                title: 'Bảng 1. Độ dốc mái đất của các hố đào tạm thời (độ dốc lớn nhất cho phép theo chiều sâu hố móng)',
                head: ['Loại đất', 'Sâu 1,5 m: góc', 'Sâu 1,5 m: tỉ lệ', 'Sâu 3 m: góc', 'Sâu 3 m: tỉ lệ', 'Sâu 5 m: góc', 'Sâu 5 m: tỉ lệ'],
                rows: [
                  ['Đất mượn', '56°', '1:0,67', '45°', '1:1', '38°', '1:1,25'],
                  ['Đất cát và cát cuội ẩm', '63°', '1:0,50', '45°', '1:1', '45°', '1:1'],
                  ['Đất cát pha', '76°', '1:0,25', '56°', '1:0,67', '50°', '1:0,85'],
                  ['Đất thịt', '90°', '1:0', '63°', '1:0,50', '53°', '1:0,75'],
                  ['Đất sét', '90°', '1:0', '76°', '1:0,25', '63°', '1:0,5'],
                  ['Hoàng thổ và đất tương tự ở trạng thái khô', '90°', '1:0', '63°', '1:0,50', '63°', '1:0,5']
                ],
                html: 'Tỉ lệ 1:0 nghĩa là được đào thẳng đứng ở chiều sâu đó.'
              },
              {
                type: 'table',
                title: 'Bảng 2. Hạn chế về chiều sâu hố đào không cần chống',
                head: ['Loại đất', 'Chiều sâu không vượt quá'],
                rows: [
                  ['Đất cát và đất lẫn sỏi sạn', '1 m'],
                  ['Đất cát pha', '1,25 m'],
                  ['Đất thịt và đất sét', '1,5 m'],
                  ['Đất thịt chắc và đất sét chắc (khi đào phải dùng cuốc chim, xà beng)', '2 m']
                ]
              },
              {
                type: 'formula',
                title: 'Chiều sâu đào thẳng đứng không cần chống đỡ',
                tex: 'H_{th} = \\frac{2C\\cos\\varphi}{\\gamma\\,\\sin^2\\!\\left(\\dfrac{90^\\circ - \\varphi}{2}\\right)}',
                symbols: [
                  ['C', 'Lực dính của đất', 'kN/m²'],
                  ['\\varphi', 'Góc ma sát trong của đất', 'độ'],
                  ['\\gamma', 'Trọng lượng riêng của đất', 'kN/m³']
                ],
                html: 'Công thức chưa kể hệ số an toàn. Giá trị tính toán không được lớn hơn giá trị cho trong Bảng 2. Công thức có kể hệ số an toàn K và tải trọng q trên mặt đất xem Chương 3.'
              },
              {
                type: 'note',
                html: 'Slide dẫn TCVN 4447-1987; bản hiện hành là TCVN 4447:2012 (Công tác đất – Thi công và nghiệm thu).'
              }
            ]
          },
          {
            id: 'c1.2.3',
            title: 'Độ tơi xốp',
            source: 'Slide Ch1 tr.8–9',
            blocks: [
              {
                type: 'concept',
                title: 'Định nghĩa',
                html: '<p>Độ tơi xốp là tính chất thể hiện khả năng thay đổi thể tích của đất trước và sau lúc đào. Ký hiệu $\\rho$ (%).</p><ul><li>$V_0$: thể tích đất <b>nguyên thổ</b>, là thể tích đất còn nằm nguyên vị trí của nó trong vỏ trái đất.</li><li>$V$: thể tích đất <b>sau khi đào</b> lên trong gầu máy xúc, đổ đống trên bờ hoặc trong thùng xe vận chuyển.</li></ul>'
              },
              {
                type: 'formula',
                title: 'Độ tơi xốp',
                tex: '\\rho = \\frac{V - V_0}{V_0}\\cdot 100\\% \\quad\\Rightarrow\\quad V = V_0\\,(1 + \\rho)',
                symbols: [
                  ['V_0', 'Thể tích đất nguyên thổ', 'm³'],
                  ['V', 'Thể tích đất sau khi đào (đất tơi)', 'm³']
                ],
                html: 'Dùng để quy đổi khối lượng đất nguyên thổ sang thể tích đất tơi khi tính số chuyến xe, sức chứa gầu.'
              },
              {
                type: 'table',
                title: 'Bảng 3. Độ tơi xốp của đất',
                head: ['Loại đất', 'Độ tơi xốp ban đầu', 'Độ tơi xốp sau khi đầm'],
                rows: [
                  ['Đất cát, sỏi', '8 – 15%', '1 – 2,5%'],
                  ['Đất dính cấp I – IV', '20 – 30%', '3 – 4%'],
                  ['Đất đá', '30 – 45%', '10 – 30%']
                ],
                html: 'Xem thêm phụ lục 3 của TCVN 4447.'
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp khi tính độ tơi xốp',
                items: [
                  'Chia cho V (đất tơi) thay vì chia cho V₀ (đất nguyên thổ).',
                  'Tính số chuyến xe theo thể tích nguyên thổ mà quên nhân (1 + ρ) để ra thể tích đất tơi trong thùng xe.',
                  'Nhầm độ tơi xốp ban đầu với độ tơi xốp sau khi đầm (đất cát, sỏi: 8–15% so với 1–2,5%).'
                ]
              }
            ]
          },
          {
            id: 'c1.2.4',
            title: 'Lưu tốc cho phép',
            source: 'Slide Ch1 tr.10',
            blocks: [
              {
                type: 'concept',
                title: 'Định nghĩa và tính chất',
                html: '<p>Lưu tốc cho phép là tốc độ của dòng chảy mà không gây xói lở đất.</p><ul><li>Đất có lưu tốc cho phép càng lớn thì khả năng chống xói mòn càng cao.</li><li>Với các công trình bằng đất tiếp xúc với dòng chảy như đập, kênh, mương... cần quan tâm tính chất này khi chọn đất thi công.</li></ul>'
              },
              {
                type: 'table',
                title: 'Lưu tốc cho phép của một số loại đất',
                head: ['Loại đất', 'Lưu tốc cho phép (m/s)'],
                rows: [
                  ['Đất cát', '0,45 – 0,8'],
                  ['Đất thịt chắc', '0,8 – 1,8'],
                  ['Đất đá', '2 – 3,5']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c1.3',
        title: '1.3. Phân cấp đất',
        sections: [
          {
            id: 'c1.3.1',
            title: 'Khái niệm phân cấp đất',
            source: 'Slide Ch1 tr.11',
            blocks: [
              {
                type: 'concept',
                title: 'Khái niệm',
                html: '<ul><li>Là cách phân loại đất dựa trên mức độ khó dễ khi thi công (bằng thủ công hoặc bằng máy). Cấp đất càng cao thì càng khó thi công.</li><li><b>Thủ công</b>: dựa vào mức hao phí thời gian của công nhân khi đào một khối lượng nhất định. Thời gian đào trên thể tích càng lớn thì cấp đất càng cao.</li><li><b>Cơ giới</b>: dựa vào mức hao phí ca máy của máy đào 1 gầu khi đào một khối lượng đất nhất định. Số ca máy trên đơn vị thể tích càng cao thì cấp đất càng lớn (đất càng rắn).</li></ul>'
              },
              {
                type: 'compare',
                title: 'So sánh ba cách phân cấp đất',
                head: ['Tiêu chí', 'Thủ công', 'Máy xúc (máy đào)', 'Máy ủi'],
                rows: [
                  ['Số cấp/nhóm', '9 cấp', '4 nhóm (I – IV)', '3 nhóm (I – III)'],
                  ['Cơ sở phân cấp', 'Hao phí thời gian công nhân trên một khối lượng đào', 'Hao phí ca máy đào 1 gầu trên một khối lượng đào', 'Mức độ khó dễ khi thi công bằng máy ủi'],
                  ['Bảng tra trong slide', 'Chỉ nêu 9 cấp', 'Bảng 6', 'Bảng 7']
                ]
              }
            ]
          },
          {
            id: 'c1.3.2',
            title: 'Phân nhóm đất cho máy xúc và máy ủi',
            source: 'Slide Ch1 tr.12–13',
            blocks: [
              {
                type: 'table',
                title: 'Bảng 6. Phân nhóm đất cho máy xúc (4 nhóm)',
                head: ['Nhóm', 'Mô tả đất'],
                rows: [
                  ['I', 'Đất có cây cỏ mọc không lẫn rễ cây và đá tảng, đất lẫn đá dăm; cát khô, cát có độ ẩm tự nhiên, á cát không lẫn đá dăm; đất bùn dày dưới 20 cm không có rễ cây; đất đồng bằng có lớp trên dày < 80 cm hoặc đất vun thành đống bị nén chặt'],
                  ['II', 'Sỏi sạn có lẫn đá to; đất sét ướt mềm không lẫn đá dăm, á sét nhẹ, á sét nặng lẫn đất bùn dày dưới 30 cm có lẫn rễ cây; đất đồng bằng có lớp dưới dày 0,8 – 2 m; đất cát mềm lẫn sỏi cuội < 10%'],
                  ['III', 'Đất sét nặng vỡ từng mảng, đất sét lẫn đá dăm dùng xẻng, mai mới xắn được; đất bùn dày < 40 cm; đất đã được nổ phá; đất đồng bằng có lớp dưới 2 – 3,5 m; đất đỏ, vàng vùng đồi núi lẫn đá ong, sỏi nhỏ, kết cấu đặc, cứng; đất cứng lẫn đá quả dừa hay sít non'],
                  ['IV', 'Đất sét cứng từng lớp lẫn đá thạch cao mềm, đất đã được nổ phá']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 7. Phân nhóm đất cho máy ủi (3 nhóm)',
                head: ['Nhóm', 'Mô tả đất'],
                rows: [
                  ['I', 'Lớp đất cỏ mọc không lẫn rễ cây và đá dăm; đất bùn không có rễ cây dày < 20 cm; đất đồng bằng có lớp trên dày < 60 cm; đất vun thành đống bị nén'],
                  ['II', 'Sỏi sạn không lẫn đá to; đất sét mềm ướt không lẫn đá dăm hoặc á sét nặng; đất bùn dày > 30 cm; đất lẫn đá tảng; đất đồng bằng dày trên 1,2 m'],
                  ['III', 'Đất sét vỡ từng mảng, xẻng, mai không xắn được; đất sét lẫn sỏi sạn, đá dăm, cát khô; đất bùn dày trên 30 cm; đất lẫn đá tảng; đất đồng bằng dày trên 1,2 m']
                ],
                html: 'Bảng 7 được chép đúng theo slide; một số mô tả (đất bùn dày trên 30 cm, đất lẫn đá tảng, đất đồng bằng dày trên 1,2 m) xuất hiện ở cả nhóm II và III.'
              },
              {
                type: 'exam',
                html: 'Nhớ số nhóm: <b>thủ công 9 cấp</b>, <b>máy xúc 4 nhóm</b>, <b>máy ủi 3 nhóm</b>. Cấp càng cao càng khó thi công.'
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c1-f1', front: 'Công thức độ ẩm của đất W?', back: '$W = \\dfrac{G - G_0}{G_0}\\cdot 100\\%$ (G: trọng lượng mẫu tự nhiên, G₀: trọng lượng mẫu khô).', source: 'Slide Ch1 tr.4' },
      { id: 'c1-f2', front: 'Phân loại đất theo độ ẩm?', back: 'Khô: W < 5%; ẩm: W = 5 – 30%; ướt: W > 30%.', source: 'Slide Ch1 tr.4' },
      { id: 'c1-f3', front: 'Công thức độ tơi xốp ρ?', back: '$\\rho = \\dfrac{V - V_0}{V_0}\\cdot 100\\%$ (V₀: nguyên thổ, V: sau khi đào).', source: 'Slide Ch1 tr.8' },
      { id: 'c1-f4', front: 'Độ tơi xốp ban đầu / sau khi đầm của đất cát, sỏi?', back: '8 – 15% / 1 – 2,5%.', source: 'Slide Ch1 Bảng 3' },
      { id: 'c1-f5', front: 'Độ tơi xốp ban đầu / sau khi đầm của đất dính cấp I – IV?', back: '20 – 30% / 3 – 4%.', source: 'Slide Ch1 Bảng 3' },
      { id: 'c1-f6', front: 'Độ tơi xốp ban đầu / sau khi đầm của đất đá?', back: '30 – 45% / 10 – 30%.', source: 'Slide Ch1 Bảng 3' },
      { id: 'c1-f7', front: 'Chiều sâu hố đào không cần chống: đất cát, đất lẫn sỏi sạn?', back: 'Không vượt quá 1 m.', source: 'Slide Ch1 Bảng 2' },
      { id: 'c1-f8', front: 'Chiều sâu hố đào không cần chống: đất cát pha?', back: 'Không vượt quá 1,25 m.', source: 'Slide Ch1 Bảng 2' },
      { id: 'c1-f9', front: 'Chiều sâu hố đào không cần chống: đất thịt và đất sét?', back: 'Không vượt quá 1,5 m.', source: 'Slide Ch1 Bảng 2' },
      { id: 'c1-f10', front: 'Chiều sâu hố đào không cần chống: đất thịt chắc, sét chắc?', back: 'Không vượt quá 2 m.', source: 'Slide Ch1 Bảng 2' },
      { id: 'c1-f11', front: 'Độ dốc mái hố đào tạm sâu 3 m trong đất mượn? Đất cát pha?', back: 'Đất mượn 45° (1:1); đất cát pha 56° (1:0,67).', source: 'Slide Ch1 Bảng 1' },
      { id: 'c1-f12', front: 'Độ dốc mái hố đào tạm sâu 5 m trong đất sét? Đất thịt?', back: 'Đất sét 63° (1:0,5); đất thịt 53° (1:0,75).', source: 'Slide Ch1 Bảng 1' },
      { id: 'c1-f13', front: 'Lưu tốc cho phép của đất cát, đất thịt chắc, đất đá?', back: 'Cát 0,45 – 0,8 m/s; thịt chắc 0,8 – 1,8 m/s; đất đá 2 – 3,5 m/s.', source: 'Slide Ch1 tr.10' },
      { id: 'c1-f14', front: 'Số cấp/nhóm đất khi phân cấp theo thủ công, máy xúc, máy ủi?', back: 'Thủ công 9 cấp; máy xúc 4 nhóm; máy ủi 3 nhóm.', source: 'Slide Ch1 tr.11–13' },
      { id: 'c1-f15', front: 'Công thức chiều sâu đào thẳng đứng không cần chống (chưa kể hệ số an toàn)?', back: '$H_{th} = \\dfrac{2C\\cos\\varphi}{\\gamma\\sin^2\\left(\\frac{90^\\circ-\\varphi}{2}\\right)}$', source: 'Slide Ch1 tr.7' }
    ]
  },
/* ===================================================================
     CHƯƠNG 2. TÍNH KHỐI LƯỢNG CÔNG TÁC ĐẤT – nguồn: Slide KTTC1 Ch2
     =================================================================== */
  {
    id: 'c2',
    number: 2,
    title: 'Tính khối lượng công tác đất',
    source: 'Slide KTTC1 Ch2',
    summary: 'Xác định kích thước công trình đất (hố móng, công trình chạy dài) và các công thức tính thể tích hố móng, công trình chạy dài.',
    lessons: [
      {
        id: 'c2.1',
        title: '2.1. Xác định kích thước công trình đất',
        sections: [
          {
            id: 'c2.1.1',
            title: 'Mục đích xác định kích thước',
            source: 'Slide Ch2 tr.2',
            blocks: [
              {
                type: 'concept',
                title: 'Vì sao phải xác định kích thước công trình đất?',
                html: '<ul><li><b>Thiết kế:</b> bóc tách tiên lượng.</li><li><b>Thi công:</b> giúp lập kế hoạch và thanh quyết toán khối lượng.</li></ul>'
              }
            ]
          },
          {
            id: 'c2.1.2',
            title: 'Công trình dạng chạy dài',
            source: 'Slide Ch2 tr.3–4',
            blocks: [
              {
                type: 'concept',
                title: 'Nguyên tắc tính',
                html: '<p>Chia công trình thành nhiều đoạn, mỗi đoạn nằm giữa 2 mặt cắt có tiết diện ngang $F_1$, $F_2$, thể tích mỗi đoạn $V_i$, rồi cộng lại $\\sum V_i$. Do đó cần xác định diện tích các mặt cắt ngang.</p><p>Ví dụ con kênh chiều dài L: các kích thước cần có là chiều rộng đáy dưới $b$, chiều dài $L$, chiều sâu đào $h$ (cốt tự nhiên và cốt đáy móng lấy ở bản vẽ kỹ thuật), hệ số mái dốc $m$.</p>'
              },
              {
                type: 'formula',
                title: 'Diện tích mặt cắt ngang khi mặt đất không bằng phẳng',
                tex: 'F = F_{ABCD} - (F_1 + F_2) = \\frac{h_1 + h_2}{2}\\left(b + mh_1 + mh_2\\right) - \\frac{mh_1^2 + mh_2^2}{2}',
                symbols: [
                  ['b', 'Chiều rộng đáy dưới', 'm'],
                  ['h_1, h_2', 'Chiều sâu đào tại hai mép mặt cắt', 'm'],
                  ['m', 'Hệ số mái dốc', '–'],
                  ['F_1, F_2', 'Diện tích hai tam giác ở hai bên mái', 'm²']
                ],
                html: 'Hình thang ABCD có đáy $DC = mh_1 + b + mh_2$; trừ đi hai tam giác $F_1 = mh_1^2/2$, $F_2 = mh_2^2/2$. Khi mặt đất phẳng ($h_1 = h_2 = h$): $F = bh + mh^2$.'
              }
            ]
          },
          {
            id: 'c2.1.3',
            title: 'Quy định kích thước đáy hố móng',
            source: 'Slide Ch2 tr.5 (dẫn TCVN 4447)',
            blocks: [
              {
                type: 'table',
                title: 'Khoảng cách tối thiểu khi mở rộng đáy hố móng',
                head: ['Trường hợp', 'Quy định'],
                rows: [
                  ['Móng băng, móng độc lập', 'Chiều rộng đáy hố ≥ kích thước đáy móng + 0,1 m bê tông lót về 2 phía; khoảng cách để đặt ván khuôn và neo giằng tăng thêm 0,2 m'],
                  ['Có công nhân làm việc dưới đáy móng', 'Khoảng cách giữa kết cấu móng và vách hố móng > 0,7 m'],
                  ['Hố móng có mái dốc', 'Khoảng cách giữa chân mái dốc và chân kết cấu móng ≥ 0,3 m'],
                  ['Hố móng lớn, rất lớn, thi công bằng máy', 'Khoảng lưu thông rộng hơn kích thước công trình 1 – 1,5 m']
                ]
              },
              {
                type: 'process',
                title: 'Trình tự xác định kích thước hố đào từ kích thước móng',
                steps: [
                  { title: 'Chiều sâu hố đào', text: 'H = h + h_lót, với h là chiều sâu chôn móng (từ cốt tự nhiên đến đáy móng), h_lót = 0,1 m bê tông lót.' },
                  { title: 'Kích thước đáy hố', text: 'a = a_m + 2·0,1 + 0,2 và b = b_m + 2·0,1 + 0,2 (a_m, b_m: kích thước đáy móng; 0,1 m lót mỗi bên; 0,2 m đặt ván khuôn, neo giằng). Mở rộng thêm nếu có người làm việc dưới đáy (> 0,7 m) hoặc thi công bằng máy (1 – 1,5 m).' },
                  { title: 'Hệ số mái dốc', text: 'Tra Bảng 1 Chương 1 theo loại đất và chiều sâu hố để có tỉ lệ 1:m.' },
                  { title: 'Kích thước miệng hố', text: 'c = a + 2mH; d = b + 2mH.' },
                  { title: 'Tính thể tích', text: 'V = H/6·[ab + (a + c)(b + d) + cd].' }
                ]
              },
              {
                type: 'exam',
                html: 'Hay hỏi: khoảng cách tối thiểu <b>0,7 m</b> (có người làm việc dưới đáy) và <b>0,3 m</b> (chân mái dốc đến chân kết cấu móng); hố lớn thi công máy mở rộng <b>1 – 1,5 m</b>.'
              },
              {
                type: 'note',
                html: 'Trình tự trên khớp lời giải mẫu trong file giải đề (H = h + 0,1; a = a_m + 2a₁ + 0,2; c = a + 2mH). Slide dẫn TCVN 4447-1987 mục 3.9; bản hiện hành là TCVN 4447:2012.'
              }
            ]
          }
        ]
      },
      {
        id: 'c2.2',
        title: '2.2. Tính thể tích hố móng, khối đất đắp',
        sections: [
          {
            id: 'c2.2.1',
            title: 'Phương pháp chung',
            source: 'Slide Ch2 tr.6',
            blocks: [
              {
                type: 'concept',
                title: 'Nguyên tắc',
                html: '<ul><li>Dựa vào các phương pháp tính thể tích của hình học không gian.</li><li>Công trình có hình dạng thông thường (hình trụ, hình hộp, hình nón…): áp dụng công thức có sẵn.</li><li>Công trình có hình dạng phức tạp: tính gần đúng sao cho sai số nằm trong phạm vi cho phép; để nâng cao độ chính xác thì chia thành nhiều hình rồi cộng lại.</li></ul>'
              }
            ]
          },
          {
            id: 'c2.2.2',
            title: 'Công thức thể tích hố móng',
            source: 'Slide Ch2 tr.8–10',
            blocks: [
              {
                type: 'process',
                title: 'Cách chia khối để lập công thức',
                steps: [
                  { title: 'Đo kích thước', text: 'Đo a, b (đáy dưới), c, d (đáy trên) và chiều cao H.' },
                  { title: 'Dựng đường vuông góc', text: 'Từ 4 đỉnh đáy nhỏ dựng 4 đường vuông góc với đáy lớn, cắt đáy trên tại A′, B′, C′, D′.' },
                  { title: 'Chia 9 khối', text: 'Qua các cạnh đáy nhỏ dựng 4 mặt phẳng vuông góc với đáy trên, chia hình khối thành 9 hình nhỏ: 1 khối hộp V1, 2 khối lăng trụ V2, 2 khối lăng trụ V3, 4 khối chóp góc V4.' },
                  { title: 'Cộng thể tích', text: 'V = V1 + 2V2 + 2V3 + 4V4, rút gọn ra công thức tổng quát.' }
                ]
              },
              {
                type: 'formula',
                title: 'Thể tích các khối thành phần',
                tex: 'V_1 = abH;\\quad V_2 = \\frac{1}{2}\\,a\\,\\frac{d-b}{2}\\,H;\\quad V_3 = \\frac{1}{2}\\,b\\,\\frac{c-a}{2}\\,H;\\quad V_4 = \\frac{1}{3}\\,\\frac{c-a}{2}\\,\\frac{d-b}{2}\\,H',
                symbols: [
                  ['V_1', 'Khối hộp ở giữa', 'm³'],
                  ['V_2, V_3', 'Các khối lăng trụ tam giác ở 4 cạnh', 'm³'],
                  ['V_4', 'Các khối chóp ở 4 góc', 'm³']
                ],
                html: '$V = V_1 + 2V_2 + 2V_3 + 4V_4$'
              },
              {
                type: 'formula',
                title: 'Thể tích hố móng (khối lăng trụ cụt)',
                tex: 'V = \\frac{H}{6}\\left[ab + (a + c)(b + d) + cd\\right]',
                symbols: [
                  ['a, b', 'Chiều dài, chiều rộng đáy dưới hố móng', 'm'],
                  ['c, d', 'Chiều dài, chiều rộng đáy trên hố móng', 'm'],
                  ['H', 'Chiều cao hố móng', 'm']
                ],
                html: 'Công thức càng chính xác khi hai đáy hố móng song song. Nếu cao trình các khối V1, V2, V3, V4 không bằng nhau thì tính riêng từng khối, cao trình mỗi khối lấy gần đúng bằng trung bình cộng cao trình các đỉnh của khối, rồi cộng $V = \\sum V_i$.'
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp',
                items: [
                  'Nhầm cặp kích thước: a đi với c (chiều dài), b đi với d (chiều rộng). Viết (a + d)(b + c) là sai.',
                  'Quên chia 6, hoặc dùng công thức trung bình hai đáy V = H·(ab + cd)/2 thay cho công thức lăng trụ cụt.',
                  'Lấy kích thước đáy móng của kết cấu làm a, b mà chưa cộng phần mở rộng (bê tông lót, ván khuôn, lối đi).',
                  'Quên cộng chiều dày lớp bê tông lót 0,1 m vào chiều sâu hố đào H.',
                  'Hố đào có phần lõm hoặc phần không đào: phải trừ thể tích phần đó (chia khối rồi cộng/trừ).'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c2.3',
        title: '2.3. Tính thể tích công trình chạy dài',
        sections: [
          {
            id: 'c2.3.1',
            title: 'Công thức gần đúng',
            source: 'Slide Ch2 tr.11–14',
            blocks: [
              {
                type: 'concept',
                title: 'Nguyên tắc',
                html: '<p>Mặt đất tự nhiên không bằng phẳng nên chiều cao công trình luôn thay đổi. Chia công trình thành những đoạn mà chiều cao trong mỗi đoạn thay đổi không đáng kể, tính $V_i$ từng đoạn rồi cộng $V = \\sum V_i$. Chia càng nhỏ thì kết quả càng chính xác.</p>'
              },
              {
                type: 'formula',
                title: 'Hai công thức gần đúng',
                tex: 'V_1 = \\frac{F_1 + F_2}{2}\\,l \\qquad V_2 = F_{tb}\\,l \\qquad V_1 > V > V_2',
                symbols: [
                  ['F_1, F_2', 'Diện tích tiết diện trước và sau', 'm²'],
                  ['F_{tb}', 'Diện tích mặt cắt trung bình (mặt cắt ở giữa đoạn)', 'm²'],
                  ['l', 'Chiều dài đoạn', 'm']
                ],
                html: 'Gọi $H_1 = (h_1+h_2)/2$, $H_2 = (h_3+h_4)/2$ là độ cao trung bình của mặt cắt trước và sau. Chỉ nên áp dụng khi $l < 50$ m và $|H_1 - H_2| \\le 0{,}5$ m.'
              }
            ]
          },
          {
            id: 'c2.3.2',
            title: 'Công thức chính xác hơn',
            source: 'Slide Ch2 tr.15–16',
            blocks: [
              {
                type: 'process',
                title: 'Cách lập công thức chính xác hơn',
                steps: [
                  { title: 'Trượt tiết diện', text: 'Trượt tiết diện bé A′B′C′D′ chồng lên tiết diện lớn ABCD.' },
                  { title: 'Hạ vuông góc', text: 'Từ C, D hạ 2 đường vuông góc xuống mặt đáy, được C1, D1.' },
                  { title: 'Chia khối', text: 'Được 3 khối: V1, V2 (hai khối chóp ở hai bên) và khối ở giữa; V = V1 + V2 + khối giữa.' },
                  { title: 'Giả thiết m1 = m2 = m', text: 'Khi mái dốc không lớn, chấp nhận ω1 = ω2 = ω = ½(h − h′)²m, rút gọn ra công thức.' }
                ]
              },
              {
                type: 'formula',
                title: 'Công thức hiệu chỉnh (m1 = m2 = m)',
                tex: 'V = \\left[\\frac{F_1 + F_2}{2} - \\frac{1}{6}(h - h\')^2 m\\right] l',
                symbols: [
                  ['h', 'Chiều cao trung bình mặt cắt trước, (h1 + h2)/2', 'm'],
                  ["h'", 'Chiều cao trung bình mặt cắt sau, (h3 + h4)/2', 'm'],
                  ['m', 'Hệ số mái dốc', '–'],
                  ['l', 'Chiều dài đoạn', 'm']
                ],
                html: 'Tổng quát: $V = \\dfrac{F_1 + F_2}{2}l - \\dfrac{\\omega_1 + \\omega_2}{6}l$ với $\\omega_1, \\omega_2$ là diện tích đáy tam giác của khối chóp. Thường áp dụng khi $L > 50$ m, $|h - h\'| > 0{,}5$ m.'
              },
              {
                type: 'compare',
                title: 'Chọn công thức cho công trình chạy dài',
                head: ['Tiêu chí', 'Công thức gần đúng', 'Công thức chính xác hơn'],
                rows: [
                  ['Điều kiện', 'l < 50 m và |H1 − H2| ≤ 0,5 m', 'L > 50 m, |h − h′| > 0,5 m'],
                  ['Biểu thức', 'V = (F1 + F2)/2 · l hoặc V = Ftb · l', 'V = [(F1 + F2)/2 − (h − h′)²m/6] · l'],
                  ['Độ chính xác', 'Kẹp giữa: V1 > V > V2', 'Cao hơn nhờ trừ phần chóp thừa']
                ]
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp',
                items: [
                  'Dùng công thức gần đúng khi l > 50 m hoặc chênh cao > 0,5 m.',
                  'Dùng 2b thay vì b trong công thức diện tích mặt cắt F (đáy hình thang ABCD là mh1 + b + mh2).',
                  'Cộng thay vì trừ số hạng hiệu chỉnh (h − h′)²m/6 khi dùng công thức với (F1 + F2)/2.'
                ]
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c2-f1', front: 'Công thức thể tích hố móng có đáy dưới a×b, đáy trên c×d, cao H?', back: '$V = \\frac{H}{6}[ab + (a+c)(b+d) + cd]$', source: 'Slide Ch2 tr.10' },
      { id: 'c2-f2', front: 'Khoảng cách tối thiểu giữa kết cấu móng và vách hố móng khi có công nhân làm việc dưới đáy?', back: 'Lớn hơn 0,7 m.', source: 'Slide Ch2 tr.5' },
      { id: 'c2-f3', front: 'Khoảng cách tối thiểu giữa chân mái dốc và chân kết cấu móng?', back: 'Ít nhất 0,3 m.', source: 'Slide Ch2 tr.5' },
      { id: 'c2-f4', front: 'Mở rộng đáy hố móng băng, móng độc lập?', back: 'Thêm 0,1 m bê tông lót về 2 phía; thêm 0,2 m để đặt ván khuôn, neo giằng.', source: 'Slide Ch2 tr.5' },
      { id: 'c2-f5', front: 'Hố móng lớn thi công bằng máy mở rộng thêm bao nhiêu?', back: 'Khoảng lưu thông rộng hơn kích thước công trình 1 – 1,5 m.', source: 'Slide Ch2 tr.5' },
      { id: 'c2-f6', front: 'Điều kiện áp dụng công thức gần đúng cho công trình chạy dài?', back: '$l < 50$ m và $|H_1 - H_2| \\le 0{,}5$ m.', source: 'Slide Ch2 tr.14' },
      { id: 'c2-f7', front: 'Quan hệ giữa V1 = (F1+F2)/2·l, V2 = Ftb·l và thể tích đúng V?', back: '$V_1 > V > V_2$', source: 'Slide Ch2 tr.13' },
      { id: 'c2-f8', front: 'Công thức chính xác hơn cho công trình chạy dài?', back: '$V = \\left[\\frac{F_1+F_2}{2} - \\frac{1}{6}(h-h\')^2 m\\right] l$, dùng khi L > 50 m, |h − h′| > 0,5 m.', source: 'Slide Ch2 tr.16' },
      { id: 'c2-f9', front: 'Diện tích mặt cắt ngang công trình chạy dài khi mặt đất không phẳng?', back: '$F = \\frac{h_1+h_2}{2}(b + mh_1 + mh_2) - \\frac{mh_1^2 + mh_2^2}{2}$', source: 'Slide Ch2 tr.4' },
      { id: 'c2-f10', front: 'Hố móng được chia thành bao nhiêu khối để lập công thức thể tích?', back: '9 khối: V = V1 + 2V2 + 2V3 + 4V4.', source: 'Slide Ch2 tr.9' }
    ]
  },
/* ===================================================================
     CHƯƠNG 3. CÔNG TÁC CHUẨN BỊ VÀ PHỤC VỤ THI CÔNG ĐẤT – nguồn: Slide KTTC1 Ch3
     =================================================================== */
  {
    id: 'c3',
    number: 3,
    title: 'Công tác chuẩn bị và phục vụ thi công đất',
    source: 'Slide KTTC1 Ch3',
    summary: 'Giải phóng mặt bằng, tiêu nước bề mặt, hạ mực nước ngầm, định vị và giác móng công trình, chống vách đất.',
    lessons: [
      {
        id: 'c3.1',
        title: '3.1. Giải phóng mặt bằng',
        sections: [
          {
            id: 'c3.1.1',
            title: 'Các công việc giải phóng mặt bằng',
            source: 'Slide Ch3 tr.2–3',
            blocks: [
              {
                type: 'concept',
                title: 'Các công việc',
                html: '<ul><li><b>Phá dỡ công trình cũ:</b> tận dụng làm chỗ ở cho công nhân; cần lập biện pháp an toàn.</li><li><b>Di chuyển mồ mả</b>, đảm bảo vệ sinh môi trường.</li><li>Lưu ý <b>điện, nước</b> phục vụ công trình.</li><li><b>Xử lý thảm thực vật</b> thấp.</li><li><b>Đào bỏ rễ cây</b> (xem bảng dưới).</li><li><b>Đá mồ côi</b> trên công trường cần phá bỏ hoặc di chuyển.</li><li><b>Bàn giao mốc giới.</b></li></ul>'
              },
              {
                type: 'table',
                title: 'Xử lý gốc cây khi giải phóng mặt bằng',
                head: ['Trường hợp', 'Cách xử lý'],
                rows: [
                  ['Rễ cây không nằm trong khu vực móng, nền đắp cao 1 – 2,5 m', 'Không cần nhổ gốc, nhưng phải cưa sát mặt đất'],
                  ['Nền đắp cao hơn nữa (> 2,5 m)', 'Có thể để nguyên gốc cây nếu gốc không cao quá 0,2 m'],
                  ['Gốc cây quá to, đường kính trên 50 cm', 'Biện pháp đánh gốc nhanh nhất là nổ mìn']
                ]
              },
              {
                type: 'exam',
                html: 'Các mốc số cần nhớ: nền đắp <b>1 – 2,5 m</b> cưa sát đất; cao hơn thì để gốc <b>≤ 0,2 m</b>; gốc <b>> 50 cm</b> nổ mìn.'
              }
            ]
          }
        ]
      },
      {
        id: 'c3.2',
        title: '3.2. Tiêu nước bề mặt',
        sections: [
          {
            id: 'c3.2.1',
            title: 'Khái niệm, điều kiện và yêu cầu',
            source: 'Slide Ch3 tr.4–5',
            blocks: [
              {
                type: 'concept',
                title: 'Khái niệm và ý nghĩa',
                html: '<p>Tiêu nước bề mặt là không để mặt bằng thi công bị ngập úng, xói lở. Mưa ngập gây ứ đọng, cản trở thi công, có thể làm đất nền mất đi tính chất vốn có, tốn chi phí xử lý.</p>'
              },
              {
                type: 'concept',
                title: 'Điều kiện và yêu cầu chung',
                html: '<ul><li>Tốc độ chảy của nước trong mương rãnh tiêu nước không được vượt quá tốc độ gây xói lở đối với từng loại đất (lưu tốc cho phép, Chương 1).</li><li>Độ dốc theo chiều nước chảy của mương rãnh tiêu theo TCVN 7957-2008.</li><li>Nước từ hệ thống tiêu nước, bãi trữ đất và mỏ vật liệu phải thoát nhanh; nếu không tự chảy được thì đặt trạm bơm tiêu nước.</li></ul>'
              }
            ]
          },
          {
            id: 'c3.2.2',
            title: 'Mương rãnh, con trạch và rãnh lộ thiên',
            source: 'Slide Ch3 tr.6–7',
            blocks: [
              {
                type: 'concept',
                title: 'Ngăn nước mưa trên bề mặt',
                html: '<p>Đào những rãnh ngăn nước mưa về phía đất cao, hoặc đào rãnh lấy đất đắp thành <b>con trạch</b>, be bờ ngăn nước.</p>'
              },
              {
                type: 'table',
                title: 'Đào rãnh lộ thiên tiêu nước hố móng',
                head: ['Hạng mục', 'Quy định'],
                rows: [
                  ['Áp dụng', 'Hố đào lớn, chiều sâu nhỏ; mặt bằng rộng; lưu lượng nước không lớn; thời gian thi công móng nhanh'],
                  ['Rãnh thoát nước lộ thiên', 'Rộng 0,6 – 0,8 m, sâu 0,8 – 1 m'],
                  ['Hố thu nước', '1,5 × 1,5 m, sâu h = 1,5 – 3 m; đáy hố thu đổ cát hạt to, sỏi nhỏ'],
                  ['Giữ thành hố', 'Đóng cừ xung quanh hố đào để giữ tường hố đào'],
                  ['Thiết bị', 'Rãnh dẫn về hố thu, trạm bơm bơm ra ngoài']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c3.3',
        title: '3.3. Hạ mực nước ngầm',
        sections: [
          {
            id: 'c3.3.1',
            title: 'Mục đích hạ mực nước ngầm',
            source: 'Slide Ch3 tr.8–9',
            blocks: [
              {
                type: 'concept',
                title: 'Mục đích',
                html: '<p>Khi đào, nước ngầm tràn vào gây sụt lở thành hố, khó thi công (nhất là đào thủ công). Hạ mực nước ngầm là làm cho nước ngầm hạ thấp cục bộ ở vị trí cách mặt (đáy) móng <b>a = 0,5 – 1 m</b> bằng phương pháp nhân tạo.</p><p>Ngoài lớp đất dưới mực nước ngầm bị bão hòa, còn phải chú ý lớp đất ướt nằm trên mực nước ngầm do hiện tượng <b>mao dẫn</b>.</p>'
              },
              {
                type: 'table',
                title: 'Chiều dày lớp đất ướt nằm trên mực nước ngầm (do mao dẫn)',
                head: ['Loại đất', 'Chiều dày (m)'],
                rows: [
                  ['Cát thô, cát hạt trung và cát hạt nhỏ', '0,3'],
                  ['Cát mịn và đất cát pha', '0,5'],
                  ['Đất sét pha, đất sét và hoàng thổ', '0,1']
                ],
                html: 'Số liệu chép đúng theo slide Ch3 tr.9.'
              }
            ]
          },
          {
            id: 'c3.3.2',
            title: 'Các phương pháp hạ mực nước ngầm',
            source: 'Slide Ch3 tr.10–11',
            blocks: [
              {
                type: 'process',
                title: 'Cấu tạo và thi công rãnh ngầm',
                steps: [
                  { title: 'Đào rãnh', text: 'Đào hệ thống rãnh ngầm xung quanh khu vực cần hạ mực nước ngầm, sâu 0,8 – 1 m, độ dốc i = 0,03 – 0,04.' },
                  { title: 'Lớp dễ thấm', text: 'Đáy rãnh là lớp dễ thấm: 50% cát hạt to + 50% sỏi nhỏ.' },
                  { title: 'Lớp cỏ', text: 'Phía trên dùng các vầng cỏ đánh mỏng để giữ cho nước phía trên không thấm vào lớp dễ thấm.' },
                  { title: 'Lớp sét', text: 'Trên cùng dùng đất sét để không cho đất rơi vào rãnh.' },
                  { title: 'Thu và bơm nước', text: 'Nước hai bên thấm vào rãnh, theo lớp dẫn nước chảy vào hố thu và được bơm ra ngoài công trình.' }
                ]
              },
              {
                type: 'concept',
                title: 'Phương pháp giếng thấm',
                html: '<p>Đào nhiều giếng xung quanh hố móng. Độ sâu giếng ấn định theo độ cao hút nước của máy bơm và điều kiện hạ mực nước ngầm thấp hơn đáy hố móng. Khi đào giếng dùng các thùng gỗ giữ vách đất để tránh sụt lở. Nước trong giếng được đưa ra ngoài bằng bơm ly tâm.</p>'
              },
              {
                type: 'compare',
                title: 'So sánh các phương pháp hạ mực nước ngầm',
                head: ['Phương pháp', 'Cấu tạo / nguyên lý', 'Phạm vi áp dụng', 'Nguồn'],
                rows: [
                  ['Rãnh ngầm', 'Rãnh sâu 0,8 – 1 m, i = 0,03 – 0,04, lớp lọc 50% cát hạt to + 50% sỏi nhỏ, dẫn về hố thu và bơm', 'Lưu lượng nước nhỏ', 'Slide tr.10; giải đề'],
                  ['Giếng thấm', 'Giếng quanh hố móng, thùng gỗ giữ vách, bơm ly tâm', 'Hố móng nhỏ, độ sâu hạ nước ngầm không quá 4 – 5 m', 'Slide tr.11; phạm vi theo giải đề'],
                  ['Ống giếng + bơm hút sâu', 'Ống giếng lọc bằng thép D = 200 – 450 mm, phần lọc dài 6 – 15 m, bơm hút sâu', 'Cần hạ mực nước ngầm sâu', 'File giải đề'],
                  ['Ống kim lọc hút sâu', 'Các giếng lọc đường kính nhỏ bố trí sát nhau theo đường thẳng quanh hố móng + máy bơm', 'Chiều sâu hạ không lớn, lượng nước ngầm lớn, thời gian thi công dài', 'File giải đề']
                ]
              },
              {
                type: 'note',
                html: 'Slide Ch3 chỉ trình bày rãnh ngầm và giếng thấm. Hai phương pháp ống giếng bơm hút sâu và ống kim lọc lấy theo lời giải trong file giải đề (câu hạ mực nước ngầm cho tầng hầm sâu 5 m).'
              }
            ]
          }
        ]
      },
      {
        id: 'c3.4',
        title: '3.4. Định vị và giác móng công trình',
        sections: [
          {
            id: 'c3.4.1',
            title: 'Cắm trục định vị',
            source: 'Slide Ch3 tr.12–15',
            blocks: [
              {
                type: 'compare',
                title: 'Các cách cắm trục định vị',
                head: ['Cách làm', 'Cấu tạo', 'Ghi chú'],
                rows: [
                  ['Cọc đơn', 'Mỗi trục xác định bởi 2 cọc; cọc gỗ tiết diện 40×40×1000 hoặc thép đường kính 20', 'Bố trí dễ nhìn, không ảnh hưởng thi công, được bảo vệ suốt thời gian thi công'],
                  ['Giá ngựa', '2 cột gỗ + 1 tấm ván ngang bào phẳng đóng phía sau cột, trên ván có đinh nhỏ làm dấu; khoảng cách 2 cột l = 0,4 – 0,6 m', 'Đặt cách mép ngoài công trình 1,5 – 2 m. Ưu: định vị dễ, chính xác. Nhược: hệ giá ngựa dài cản trở giao thông thi công'],
                  ['Công trình xây chen', 'Đánh dấu tim trục lên các công trình lân cận', 'Dấu mốc sơn rõ ràng, ở vị trí dễ quan sát, được bảo quản']
                ]
              },
              {
                type: 'concept',
                title: 'Giá ngựa làm dấu nhiều tim trục',
                html: '<p>Chiều dài ván ngang phụ thuộc khoảng cách giữa hai tim (trục) biên. Đo cẩn thận 2 – 3 lần rồi vạch bằng bút chì lên ván ngang, sau đó đóng đinh làm dấu.</p>'
              }
            ]
          },
          {
            id: 'c3.4.2',
            title: 'Giác móng công trình',
            source: 'Slide Ch3 tr.16',
            blocks: [
              {
                type: 'process',
                title: 'Trình tự giác móng',
                steps: [
                  { title: 'Chuẩn bị', text: 'Chuẩn bị đầy đủ bản vẽ và các dụng cụ cần thiết.' },
                  { title: 'Xác định diện tích hố đào', text: 'Dựa vào bản vẽ thiết kế móng và tính chất của đất.' },
                  { title: 'Kiểm tra cọc mốc chuẩn', text: 'Kiểm tra vị trí các cọc mốc chuẩn đã bàn giao giữa bên giao thầu và bên thi công (thường đúc bê tông, đặt ở chỗ không vướng công trình, rào bảo vệ).' },
                  { title: 'Triển khai tim móng', text: 'Từ các trục định vị triển khai các đường tim móng.' },
                  { title: 'Xác định 4 đỉnh hố đào', text: 'Từ đường tim phát triển ra bốn đỉnh của hố đào.' },
                  { title: 'Rải vôi', text: 'Dùng vôi bột (hoặc sơn) rải theo chu vi hố đào.' },
                  { title: 'Cao độ chuẩn', text: 'Mỗi hố đào hoặc nhóm hố gần nhau có một cao độ chuẩn để kiểm tra cao trình hố đào.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c3.5',
        title: '3.5. Chống vách đất',
        sections: [
          {
            id: 'c3.5.1',
            title: 'Khi nào phải chống vách đất',
            source: 'Slide Ch3 tr.17–18',
            blocks: [
              {
                type: 'concept',
                title: 'Phạm vi áp dụng',
                html: '<ul><li>Công trình xây chen, phải đào hố móng có thành thẳng đứng.</li><li>Hố đào sâu mà không thể mở rộng (mở rộng quá ảnh hưởng kinh tế khi đào và lấp).</li><li>Mực nước ngầm cao hơn chiều sâu chôn móng.</li></ul>'
              },
              {
                type: 'table',
                title: 'Trường hợp cho phép đào thẳng đứng không cần gia cố',
                head: ['Loại đất', 'Chiều cao hố móng'],
                rows: [
                  ['Đất cát lẫn sỏi sạn', 'H_td ≤ 1 m'],
                  ['Đất pha cát', 'H_td ≤ 1,25 m'],
                  ['Đất thịt, đất sét', 'H_td ≤ 1,5 m'],
                  ['Đất thịt hoặc đất sét chắc', 'H_td ≤ 2 m']
                ]
              },
              {
                type: 'formula',
                title: 'Chiều sâu tối đa cho phép đào thẳng đứng (có hệ số an toàn)',
                tex: 'H_{td} = \\frac{1}{\\gamma}\\left[\\frac{2C}{K\\cdot \\mathrm{tg}\\left(45^\\circ - \\dfrac{\\varphi}{2}\\right)} - q\\right]',
                symbols: [
                  ['H_{td}', 'Chiều sâu tối đa cho phép đào thẳng đứng', 'm'],
                  ['\\gamma', 'Trọng lượng riêng của đất', 'T/m³'],
                  ['C', 'Lực dính của đất', 'T/m²'],
                  ['\\varphi', 'Góc ma sát trong của đất', 'độ'],
                  ['K', 'Hệ số an toàn, 1,5 – 2', '–'],
                  ['q', 'Tải trọng đè trên mặt đất', 'T/m²']
                ],
                html: 'Nếu $H_{\\text{đào}} \\le H_{td}$ thì không cần gia cố (chống vách). Nếu $H_{\\text{đào}} > H_{td}$ thì phải gia cố hoặc đào giật cấp.'
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp',
                items: [
                  'Quên trừ tải trọng q trên mặt đất trước khi chia cho γ.',
                  'Dùng tg(45° + φ/2) thay cho tg(45° − φ/2).',
                  'Để máy tính ở chế độ radian khi tính tg.',
                  'Dùng lẫn đơn vị: γ (T/m³), C và q (T/m²) phải cùng hệ đơn vị.'
                ]
              }
            ]
          },
          {
            id: 'c3.5.2',
            title: 'Các biện pháp chống vách đất',
            source: 'Slide Ch3 tr.19–24',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh 3 biện pháp chống vách',
                head: ['Tiêu chí', 'Ván ngang', 'Ván dọc', 'Thanh giằng'],
                rows: [
                  ['Áp dụng', 'Rãnh sâu 3 – 5 m, đất không có hoặc ít nước ngầm, độ dính kết nhỏ', 'Đất ẩm ướt, có bùn hay cát chảy, sâu 2 – 4 m', 'Hố sâu > 2 m, chiều rộng hố quá lớn, xung quanh còn đất rộng'],
                  ['Bộ phận chính', 'Ván ngang, thanh đứng, thanh văng, gối tựa, thanh xiên, thanh duỗi, cọc thế', 'Ván dọc, nẹp ngang, thanh chống ngang, gối tựa đứng', 'Ván, cọc đứng, cọc giữ, thanh giằng'],
                  ['Cách thi công', 'Đào 0,5 – 1 m rồi ép ván, đào đến đâu hạ ván tới đó', 'Đóng ván quanh thành, đào đến đâu đóng ván tới đó', 'Đào và chống như ván ngang; đóng cọc đứng, cọc giữ cách B, giằng lại'],
                  ['Thông số', 'Ván dày 2 – 3 cm, rộng 20 – 25 cm; cọc 6×8, 8×10, 8×12 cm; thanh văng 5×5, 6×6 cm', 'Như ván ngang', 'B > H/tgφ; cọc đứng sâu 0,7 – 1 m']
                ]
              },
              {
                type: 'process',
                title: 'Thi công chống vách bằng ván ngang',
                steps: [
                  { title: 'Chuẩn bị vật liệu', text: 'Ván dày 2 – 3 cm, rộng 20 – 25 cm; cọc chống 6×8, 8×10, 8×12 cm; thanh văng 5×5, 6×6 cm, dài hơn khoảng cách 2 nẹp khoảng 2 cm.' },
                  { title: 'Đào đợt đầu', text: 'Đào hố móng xuống sâu 0,5 – 1 m.' },
                  { title: 'Ép ván', text: 'Ép sát các mảng ván vào 2 bên vách, đỡ bằng thanh chống ngang hoặc chống xiên.' },
                  { title: 'Đào và hạ ván', text: 'Cứ đào được 1 thân ván thì hạ ván và cọc chống tới đó, dùng các đoạn nẹp đứng tạm thời.' },
                  { title: 'Đặt nẹp suốt', text: 'Khi đào hết chiều sâu, đặt nẹp đứng chạy suốt chiều sâu bên cạnh nẹp tạm, chống ngang bằng thanh văng, rồi tháo nẹp tạm.' },
                  { title: 'Kiểm tra', text: 'Mảng ván trên cao hơn mặt đất 5 – 10 cm; khoảng cách các cọc chống phải được tính toán.' }
                ]
              },
              {
                type: 'process',
                title: 'Thi công chống vách bằng thanh giằng',
                steps: [
                  { title: 'Xác định phạm vi', text: 'Xác định phạm vi góc nội ma sát φ: B > H/tgφ (H: chiều sâu chôn móng, B: khoảng cách từ mép hố móng đến cọc giữ).' },
                  { title: 'Đào và chống ván', text: 'Đào móng và chống đỡ ván như chống ván ngang.' },
                  { title: 'Đóng cọc đứng', text: 'Khi đạt độ sâu thiết kế, đóng cọc đứng sát hai vách ván, sâu xuống đất 0,7 – 1 m.' },
                  { title: 'Đóng cọc giữ', text: 'Đóng cọc giữ theo khoảng cách B.' },
                  { title: 'Giằng', text: 'Giằng cọc đứng vào cọc giữ bằng thanh giằng.' }
                ]
              },
              {
                type: 'process',
                title: 'Thi công chống vách bằng ván dọc',
                steps: [
                  { title: 'Đóng ván', text: 'Ván được đóng xung quanh thành hố đào.' },
                  { title: 'Đào và liên kết', text: 'Đào đất đến đâu đóng ván tới đó, dùng nẹp ngang liên kết rồi đóng thanh văng liên kết ngang.' },
                  { title: 'Đỡ nẹp', text: 'Dùng các đoạn gỗ đỡ để nẹp ngang không rơi khi liên kết.' }
                ]
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c3-f1', front: 'Xử lý gốc cây khi nền đắp cao 1 – 2,5 m?', back: 'Không cần nhổ gốc (nếu không nằm trong khu vực móng) nhưng phải cưa sát mặt đất.', source: 'Slide Ch3 tr.2' },
      { id: 'c3-f2', front: 'Gốc cây đường kính trên bao nhiêu thì đánh gốc bằng nổ mìn?', back: 'Trên 50 cm.', source: 'Slide Ch3 tr.3' },
      { id: 'c3-f3', front: 'Kích thước rãnh lộ thiên và hố thu nước?', back: 'Rãnh rộng 0,6 – 0,8 m, sâu 0,8 – 1 m; hố thu 1,5 × 1,5 m, sâu 1,5 – 3 m.', source: 'Slide Ch3 tr.7' },
      { id: 'c3-f4', front: 'Hạ mực nước ngầm xuống dưới đáy móng bao nhiêu?', back: 'a = 0,5 – 1 m.', source: 'Slide Ch3 tr.8' },
      { id: 'c3-f5', front: 'Thông số rãnh ngầm hạ mực nước ngầm?', back: 'Sâu 0,8 – 1 m; i = 0,03 – 0,04; đáy 50% cát hạt to + 50% sỏi nhỏ.', source: 'Slide Ch3 tr.10' },
      { id: 'c3-f6', front: 'Chiều dày lớp đất ướt do mao dẫn: cát mịn và cát pha?', back: '0,5 m (cát thô, trung, nhỏ 0,3 m; sét pha, sét, hoàng thổ 0,1 m).', source: 'Slide Ch3 tr.9' },
      { id: 'c3-f7', front: 'Cọc định vị đơn làm bằng gì?', back: 'Gỗ tiết diện 40×40×1000 hoặc thép đường kính 20; mỗi trục 2 cọc.', source: 'Slide Ch3 tr.12' },
      { id: 'c3-f8', front: 'Giá ngựa: khoảng cách 2 cột và khoảng cách đặt so với mép công trình?', back: 'Hai cột cách nhau 0,4 – 0,6 m; đặt cách mép ngoài công trình 1,5 – 2 m.', source: 'Slide Ch3 tr.13' },
      { id: 'c3-f9', front: 'Công thức chiều sâu đào thẳng đứng có hệ số an toàn?', back: '$H_{td} = \\frac{1}{\\gamma}\\left[\\frac{2C}{K\\,\\mathrm{tg}(45^\\circ - \\varphi/2)} - q\\right]$, K = 1,5 – 2.', source: 'Slide Ch3 tr.18' },
      { id: 'c3-f10', front: 'Chống vách bằng ván ngang áp dụng khi nào?', back: 'Rãnh sâu 3 – 5 m, đất không có hoặc ít nước ngầm, độ dính kết nhỏ.', source: 'Slide Ch3 tr.19' },
      { id: 'c3-f11', front: 'Chống vách bằng ván dọc áp dụng khi nào?', back: 'Đất ẩm ướt, có bùn hay cát chảy, sâu 2 – 4 m.', source: 'Slide Ch3 tr.22' },
      { id: 'c3-f12', front: 'Chống vách bằng thanh giằng: điều kiện khoảng cách cọc giữ B?', back: 'B > H/tgφ; áp dụng khi hố sâu > 2 m, rộng, xung quanh còn đất rộng.', source: 'Slide Ch3 tr.23–24' },
      { id: 'c3-f13', front: 'Kích thước ván và thanh văng khi chống ván ngang?', back: 'Ván dày 2 – 3 cm, rộng 20 – 25 cm; thanh văng 5×5, 6×6 cm, dài hơn khoảng cách 2 nẹp khoảng 2 cm.', source: 'Slide Ch3 tr.19' }
    ]
  },
/* ===================================================================
     CHƯƠNG 4. KỸ THUẬT THI CÔNG ĐÀO ĐẤT – nguồn: Slide KTTC1 Ch4
     =================================================================== */
  {
    id: 'c4',
    number: 4,
    title: 'Kỹ thuật thi công đào đất',
    source: 'Slide KTTC1 Ch4',
    summary: 'Đào đất thủ công và trong điều kiện đặc biệt (nước ngầm, cát trượt, bùn chảy, cát chảy); máy đào một gầu (gầu thuận, gầu nghịch, gầu dây) và năng suất; máy ủi; máy cạp; các sự cố khi đào đất.',
    lessons: [
      {
        id: 'c4.1',
        title: '4.1. Thi công đào đất thủ công',
        sections: [
          {
            id: 'c4.1.1',
            title: 'Dụng cụ và nguyên tắc tổ chức',
            source: 'Slide Ch4 tr.2',
            blocks: [
              {
                type: 'concept',
                title: 'Dụng cụ',
                html: '<ul><li>Dụng cụ đào: xẻng, cuốc bàn, mai, cuốc chim, choòng, xà beng.</li><li>Phương tiện vận chuyển: băng chuyền, giàn đội, xe cải tiến…</li></ul>'
              },
              {
                type: 'table',
                title: 'Ba nguyên tắc tổ chức thi công đất thủ công',
                head: ['Nguyên tắc', 'Nội dung'],
                rows: [
                  ['Nguyên tắc 1', 'Chọn dụng cụ thích ứng tùy theo loại đất; kết hợp thủ công + cơ giới'],
                  ['Nguyên tắc 2', 'Phải có phương pháp làm giảm khó khăn cho thi công'],
                  ['Nguyên tắc 3', 'Tổ chức thi công hợp lý; tổ chức vận chuyển hợp lý']
                ]
              }
            ]
          },
          {
            id: 'c4.1.2',
            title: 'Các biện pháp đào thủ công',
            source: 'Slide Ch4 tr.3–4',
            blocks: [
              {
                type: 'compare',
                title: 'Đào thủ công theo chiều sâu và điều kiện nước',
                head: ['Trường hợp', 'Biện pháp'],
                rows: [
                  ['Hố móng sâu < 1,5 m và hẹp', 'Dùng cuốc hay xẻng đào, hất đất lên miệng hố và vận chuyển đất thừa đi'],
                  ['Hố móng sâu > 1,5 m và rộng', 'Đào theo bậc thang: dễ bố trí nhân lực, dễ đảm bảo kích thước, dễ vận chuyển đất'],
                  ['Có nước ngầm hoặc mùa mưa', 'Đào rãnh thu nước về một chỗ để bơm đi, rồi đào lan rộng ra, cứ thế từng lớp đến độ sâu thiết kế']
                ]
              },
              {
                type: 'process',
                title: 'Đào đất khi có nước ngầm hay trong mùa mưa',
                steps: [
                  { title: 'Đào rãnh thu nước', text: 'Đào một rãnh thu nước vào một chỗ để bơm thoát đi (độ sâu rãnh tùy lượng nước và cấp đất).' },
                  { title: 'Mở rộng', text: 'Đào lan dần ra phía rộng hơn.' },
                  { title: 'Lặp theo lớp', text: 'Cứ thế tiến hành từng lớp đến khi đạt độ sâu thiết kế.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c4.2',
        title: '4.2. Đào đất trong điều kiện đặc biệt',
        sections: [
          {
            id: 'c4.2.1',
            title: 'Nơi có cát trượt, đất bùn chảy',
            source: 'Slide Ch4 tr.5',
            blocks: [
              {
                type: 'process',
                title: 'Đào đất nơi có cát trượt, đất bùn chảy',
                steps: [
                  { title: 'Chuẩn bị', text: 'Cọc tre/gỗ, phên nứa, rơm.' },
                  { title: 'Đào rãnh nhỏ', text: 'Đào một rãnh nhỏ.' },
                  { title: 'Làm hàng rào', text: 'Đóng một hàng cọc, tết phên nứa và chèn rơm về phía sau.' },
                  { title: 'Đào lớp 1', text: 'Đào lớp đất thứ nhất có độ sâu bằng độ sâu của hàng rào vừa tạo.' },
                  { title: 'Lặp lại', text: 'Đào một rãnh gần chân hàng rào đầu tiên và làm hàng rào thứ hai, cứ thế đến khi đạt độ sâu thiết kế.' }
                ]
              }
            ]
          },
          {
            id: 'c4.2.2',
            title: 'Nơi có cát chảy',
            source: 'Slide Ch4 tr.6–8',
            blocks: [
              {
                type: 'concept',
                title: 'Hiện tượng cát chảy',
                html: '<p>Thường gặp khi đào hố móng trong đất cát mịn có nước ngầm: các hạt cát di động dưới áp lực thủy động của nước đến lấp kín nơi vừa đào sau một thời gian ngắn.</p>'
              },
              {
                type: 'compare',
                title: 'Biện pháp theo chiều dày lớp cát chảy',
                head: ['Trường hợp', 'Biện pháp'],
                rows: [
                  ['Lớp cát chảy mỏng', 'Đóng ván cừ gỗ hay cừ thép xuyên qua lớp cát chảy tới lớp đất không thấm, tạo hàng rào kín quanh hố đào'],
                  ['Lớp cát chảy khá dày', 'Hạ mực nước ngầm. Nếu không hạ: mái dốc thoải m = 3, chống vách bằng cọc tre, phên nứa, rơm rạ để giữ cát, cho nước thấm qua']
                ]
              },
              {
                type: 'mistake',
                title: 'Xử lý sự cố khi chống cát chảy bằng phên, rơm',
                items: [
                  'Nước bị tắc không chảy: bới rơm lên rửa sạch cát và làm lại.',
                  'Nước vẫn ứ lại tạo cột nước: dùng ống tiêu nước (ống tre, ống nhựa) xuyên qua hàng rào chắn, vét rãnh thu nước và đắp đất be bờ phía hàng rào.'
                ]
              },
              {
                type: 'exam',
                html: 'Nhớ: mái dốc khi đào trong lớp cát chảy dày mà không hạ nước ngầm là <b>m = 3</b>.'
              }
            ]
          }
        ]
      },
      {
        id: 'c4.3',
        title: '4.3. Thi công đào đất bằng máy đào một gầu',
        sections: [
          {
            id: 'c4.3.1',
            title: 'Máy đào gầu thuận',
            source: 'Slide Ch4 tr.9–13',
            blocks: [
              {
                type: 'concept',
                title: 'Đặc điểm',
                html: '<ul><li>Dùng để đào hố có H > 5 m, thể tích hố đào lớn.</li><li>Máy và phương tiện vận chuyển đều đứng ở cốt đáy hố đào; phải làm đường cho máy và xe chuyển đất; vừa tiến vừa đào.</li><li>Tay cần ngắn, xúc thuận nên chắc khỏe, đào được đất <b>cấp II – IV</b>.</li><li>Dung tích gầu 0,5 – 2 m³ (loại 2 m³ để khai thác vật liệu, bóc đất, thi công đập chắn nước).</li></ul>'
              },
              {
                type: 'table',
                title: 'Thông số kỹ thuật máy đào gầu thuận',
                head: ['Ký hiệu', 'Ý nghĩa'],
                rows: [
                  ['R_I = R_min', 'Bán kính nhỏ nhất, ứng với chiều sâu đào thấp hơn cao trình máy đứng H_I'],
                  ['R_II', 'Bán kính đào ở cao trình máy đứng'],
                  ['R_III = R_max', 'Bán kính đào lớn nhất, chiều cao tương ứng H_III'],
                  ['R_IV', 'Bán kính đào ứng với chiều cao đào lớn nhất H_IV = H_max'],
                  ['r_1', 'Bán kính ứng với chiều cao đổ đất lớn nhất h_1 = h_max'],
                  ['r_2 = r_max', 'Bán kính đổ đất lớn nhất, chiều cao gầu đổ tương ứng h_2'],
                  ['e', 'Khoảng cách từ mũi gầu tới phương tiện vận chuyển, e = 0,8 – 1 m; h_max ≥ h phương tiện + e']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 8. Chiều cao khoang đào thích hợp với máy đào (m)',
                head: ['Loại đất', 'Gầu 0,15 – 0,35 m³', 'Gầu 0,5 – 0,8 m³', 'Gầu 1,0 – 1,25 m³'],
                rows: [
                  ['Đất tơi xốp', '1,75', '2,0', '2,5'],
                  ['Đất trung bình', '2,5', '3,0', '3,5'],
                  ['Đất chắc', '4,0', '4,5', '5,5']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 9. Chiều cao lớn nhất cho phép của mặt khoang đào',
                head: ['Dung tích gầu (m³)', 'Góc nghiêng cần (độ)', 'Chiều cao lớn nhất cho phép (m)'],
                rows: [
                  ['0,25', '45 – 60', '4,8 – 5,5'],
                  ['0,4 – 0,8', '45 – 60', '6,6 – 7,8'],
                  ['0,65 – 0,8', '45 – 60', '6,8 – 7,9'],
                  ['1 – 1,25', '45 – 60', '8 – 9'],
                  ['1,6 – 2,5', '45 – 60', '9,3 – 10,8']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 10. Trọng tải lớn nhất của ô tô phục vụ máy đào',
                head: ['Dung tích gầu (m³)', '0,4 – 0,65', '1 – 1,6', '2,5', '4,6'],
                rows: [
                  ['Trọng tải lớn nhất (tấn)', '4,5', '7', '12', '18']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 11. Tải trọng hợp lý của ô tô (tấn) theo cự ly vận chuyển và dung tích gầu',
                head: ['Cự ly (km)', '0,4', '0,65', '1,0', '1,25', '1,6', '2,5', '4,6'],
                rows: [
                  ['0,5', '4,5', '4,5', '7', '7', '10', '–', '–'],
                  ['1,0', '7', '7', '10', '10', '10', '12', '27'],
                  ['1,5', '7', '7', '10', '10', '12', '18', '27'],
                  ['2,0', '7', '10', '10', '12', '18', '18', '27'],
                  ['3,0', '7', '10', '12', '12', '18', '27', '40'],
                  ['4,0', '10', '10', '12', '18', '18', '27', '40'],
                  ['5,0', '10', '10', '12', '18', '18', '27', '40']
                ],
                html: 'Ở cự ly 0,5 km slide chỉ ghi 5 giá trị (gầu 0,4 – 1,6 m³).'
              }
            ]
          },
          {
            id: 'c4.3.2',
            title: 'Các cách đào của máy đào gầu thuận và điều kiện đổ đất lên xe',
            source: 'Slide Ch4 tr.14–19',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh các cách đào của máy gầu thuận',
                head: ['Cách đào', 'Bố trí', 'Chu kỳ', 'Năng suất'],
                rows: [
                  ['Đào dọc đổ bên', 'Máy di chuyển dọc hố; xe chạy song song đường di chuyển của máy; góc quay β nhỏ', 'Tck = tđào + tđổ + 2tquay + to; máy chỉ quay khoảng 1/4 vòng để đổ', 'Cao'],
                  ['Đào dọc đổ sau', 'Xe ben đứng phía sau máy, phải chạy lùi trong rãnh để vào lấy đất', 'Góc quay β lớn nên thời gian đổ lớn', 'Giảm'],
                  ['Đào ngang', 'Đường di chuyển của máy vuông góc với hướng vận chuyển đất; đào bậc + đào đợt', '–', 'Thấp; máy đứng kém ổn định']
                ]
              },
              {
                type: 'formula',
                title: 'Điều kiện để máy đào đổ được đất lên xe',
                tex: 'H_k = h_{max} - (h_{xe} + 0{,}8) \\qquad H_{\\text{bậc}} \\le h_{max} - (h_{\\text{ôtô}} + 0{,}8)',
                symbols: [
                  ['H_k', 'Chiều sâu khoang đào (máy đứng dưới, xe đứng trên bờ)', 'm'],
                  ['h_{max}', 'Chiều cao đổ đất lớn nhất của máy', 'm'],
                  ['h_{xe}', 'Chiều cao từ mặt đất đến miệng thùng ô tô', 'm'],
                  ['0{,}8', 'Chiều cao dự trữ an toàn', 'm']
                ],
                html: 'Công thức thứ hai dùng khi đào kiểu bậc ($H_{\\text{bậc}}$: chiều cao bậc đất).'
              }
            ]
          },
          {
            id: 'c4.3.3',
            title: 'Máy đào gầu nghịch và gầu dây',
            source: 'Slide Ch4 tr.20–25',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh 3 loại máy đào một gầu',
                head: ['Tiêu chí', 'Gầu thuận', 'Gầu nghịch', 'Gầu dây'],
                rows: [
                  ['Phạm vi', 'Hố có H > 5 m, thể tích lớn', 'Hố móng nông h ≤ 4 m', 'Hố móng lớn, sâu, có nước ngầm'],
                  ['Cấp đất', 'II – IV', '–', 'I – II'],
                  ['Vị trí máy và xe', 'Cùng đứng ở cốt đáy hố', 'Cùng cao trình (trên miệng hố), tổ chức vận chuyển đơn giản', 'Tay cần dài, bán kính đổ lớn'],
                  ['Năng suất', 'Cao nhất', 'Thấp hơn gầu thuận', 'Thấp hơn gầu thuận và gầu nghịch'],
                  ['Hệ số K₂', '1', '< 1', '< 1'],
                  ['Cách đào', 'Đào dọc (đổ bên, đổ sau), đào ngang', 'Đào dọc (E ≤ 3 m, máy lùi), đào ngang (E > 3 m)', 'Đào dọc, đào ngang; hố lớn đào nhiều rãnh']
                ]
              },
              {
                type: 'table',
                title: 'Thông số kỹ thuật máy đào gầu nghịch và gầu dây',
                head: ['Máy', 'Ký hiệu', 'Ý nghĩa'],
                rows: [
                  ['Gầu nghịch', 'R_I', 'Bán kính đổ đất, chiều cao tương ứng H_I'],
                  ['Gầu nghịch', 'R_III = R_max', 'Bán kính đào lớn nhất, chiều cao đào tương ứng H_III = H_0'],
                  ['Gầu nghịch', 'H_IV = H_max', 'Chiều sâu đào đất lớn nhất'],
                  ['Gầu dây', 'R_I', 'Bán kính quăng gầu lớn nhất'],
                  ['Gầu dây', 'R_II', 'Bán kính đổ đất'],
                  ['Gầu dây', 'H_I', 'Chiều sâu lớn nhất máy đào được ở một vị trí đứng'],
                  ['Gầu dây', 'H_II', 'Chiều cao đổ đất lớn nhất']
                ]
              },
              {
                type: 'process',
                title: 'Máy đào gầu dây đào theo nhiều rãnh',
                steps: [
                  { title: 'Rãnh 1', text: 'Máy đứng ở trục I đào lớp đất thứ nhất, đổ đất tại 1′.' },
                  { title: 'Rãnh 2', text: 'Máy chuyển sang trục II đào lớp đất thứ hai, đổ đất tại 2′.' },
                  { title: 'Lặp lại', text: 'Tiếp tục đến khi hết tiết diện hố đào.' }
                ]
              },
              {
                type: 'note',
                html: 'File giải đề (câu 7) bổ sung cho máy đào gầu nghịch: dung tích gầu phổ biến 0,15 – 0,5 m³; bán kính đào tối ưu R₀ = 0,9R_max; đào dọc E_max = 2R_max, E = 1,42R_max – 1,73R_max; đào ngang E ≤ R_max. Slide không có các số liệu này.'
              }
            ]
          },
          {
            id: 'c4.3.4',
            title: 'Năng suất máy đào một gầu',
            source: 'Slide Ch4 tr.26–28',
            blocks: [
              {
                type: 'formula',
                title: 'Năng suất kỹ thuật',
                tex: 'N_{KT} = 60\\cdot n\\cdot q\\cdot K_1\\cdot K_2\\cdot\\frac{1}{\\rho_0}\\ (\\text{m}^3/\\text{h}),\\qquad n = \\frac{60}{T_{ck}}',
                symbols: [
                  ['q', 'Dung tích gầu', 'm³'],
                  ['K_1', 'Hệ số xúc đất (độ đầy, vơi của gầu)', '–'],
                  ['K_2', 'Hệ số loại máy: gầu thuận K₂ = 1; gầu dây, gầu nghịch K₂ < 1', '–'],
                  ['\\rho_0', 'Độ tơi ban đầu của đất (hệ số, > 1)', '–'],
                  ['n', 'Số chu kỳ đào trong một phút', 'lần/phút'],
                  ['T_{ck}', 'Thời gian một chu kỳ', 's']
                ]
              },
              {
                type: 'formula',
                title: 'Chu kỳ đào',
                tex: 'T_{ck} = t_1 + t_2 + t_3 + t_4 + t_0\\ (\\text{s})',
                symbols: [
                  ['t_1', 'Thời gian đào đất (không đổi)', 's'],
                  ['t_2', 'Thời gian quay máy đến chỗ đổ', 's'],
                  ['t_3', 'Thời gian đổ đất (không đổi)', 's'],
                  ['t_4', 'Thời gian quay máy về đào', 's'],
                  ['t_0', 'Thời gian điều chỉnh vị trí máy, phương tiện và thao tác khác', 's']
                ]
              },
              {
                type: 'formula',
                title: 'Năng suất thực',
                tex: 'N_T = N_{KT}\\cdot Z\\cdot K_t\\ (\\text{m}^3/\\text{ca})',
                symbols: [
                  ['Z', 'Số giờ làm việc trong 1 ca', 'h'],
                  ['K_t', 'Hệ số sử dụng thời gian, 0,8 – 0,85', '–']
                ],
                html: 'Muốn tăng năng suất phải tăng n, tức giảm $T_{ck}$: rút ngắn thời gian quay máy $t_2$, $t_4$ và tăng hệ số xúc đất; về tổ chức, giảm thời gian chết.'
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp',
                items: [
                  'Dùng ρ₀ dạng phần trăm (0,2) thay cho hệ số tơi (1,2). Trong công thức năng suất ρ₀ là hệ số > 1.',
                  'Tính n = 60/Tck với Tck đổi ra phút: n phải là số chu kỳ trong một phút, Tck tính bằng giây.',
                  'Quên K₂ < 1 với máy gầu nghịch, gầu dây.',
                  'Năng suất ca: quên nhân hệ số sử dụng thời gian Kt.'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c4.4',
        title: '4.4. Thi công đất bằng máy ủi',
        sections: [
          {
            id: 'c4.4.1',
            title: 'Đặc điểm, phạm vi và sơ đồ vận hành',
            source: 'Slide Ch4 tr.29–31',
            blocks: [
              {
                type: 'concept',
                title: 'Đặc điểm và phạm vi áp dụng',
                html: '<ul><li>Làm việc độc lập hay phối hợp với máy khác.</li><li>Đào hố, rãnh, bóc tầng đất phủ trên bãi vật liệu đồng thời vận chuyển đi đổ (đắp).</li><li>Đào được đất <b>cấp I – III</b>; đắp nền cao <b>1 – 1,5 m</b>.</li><li>Khoảng cách vận chuyển thích hợp <b>30 – 50 m</b>.</li><li>Tốc độ di chuyển phải phù hợp loại đất, điều kiện làm việc, công suất và kiểu máy.</li></ul>'
              },
              {
                type: 'table',
                title: 'Bốn sơ đồ vận hành máy ủi',
                head: ['Sơ đồ', 'Mô tả'],
                rows: [
                  ['Đào tiến lùi (đào thẳng về lùi)', 'Đào, vận chuyển, đổ đất theo một đường thẳng rồi chạy lùi về'],
                  ['Đào tiến quay', 'Tiến lên đào, quay để đổ đất, chạy về không tải'],
                  ['Đào bậc', 'Đào theo từng bậc'],
                  ['Đào số tám', 'Máy chạy theo hình số 8 giữa các vị trí đào và đổ']
                ]
              },
              {
                type: 'note',
                html: 'File giải đề ghi thêm: chiều sâu đào hoặc đắp không quá 2 m, cự ly vận chuyển không quá 100 – 180 m, sơ đồ thẳng về lùi cho cự ly 10 – 50 m. Đáp án trắc nghiệm theo slide: đắp 1 – 1,5 m, cự ly thích hợp 30 – 50 m.'
              }
            ]
          },
          {
            id: 'c4.4.2',
            title: 'Năng suất máy ủi và biện pháp tăng năng suất',
            source: 'Slide Ch4 tr.32–34',
            blocks: [
              {
                type: 'formula',
                title: 'Năng suất kỹ thuật máy ủi',
                tex: 'N_{KT} = 60\\cdot n\\cdot q\\cdot K_x\\cdot K_i\\ (\\text{m}^3/\\text{h}),\\quad n = \\frac{60}{T_{ck}},\\quad T_{ck} = \\frac{l_d}{v_d} + \\frac{l_{vc}}{v_{vc}} + \\frac{l_d + l_{vc}}{v_0} + t_0',
                symbols: [
                  ['q', 'Lượng đất tính toán trước bàn gạt', 'm³'],
                  ['K_x', 'Hệ số xúc đất', '–'],
                  ['K_i', 'Hệ số phụ thuộc độ dốc mặt đất', '–'],
                  ['l_d, l_{vc}', 'Quãng đường đào đất, vận chuyển đất', 'm'],
                  ['v_d, v_{vc}', 'Vận tốc khi đào và khi vận chuyển', 'm/s'],
                  ['v_0', 'Vận tốc chạy về', 'm/s'],
                  ['t_0', 'Thời gian quay, cài số, nâng hạ bàn gạt', 's']
                ],
                html: 'Các thành phần của $T_{ck}$ tính bằng giây thì $n = 60/T_{ck}$ là số chu kỳ trong một phút (slide ghi đơn vị $T_{ck}$ là phút nhưng vận tốc lại tính m/s; web thống nhất tính $T_{ck}$ bằng giây). Năng suất thực dụng $N_{TD} = N_{KT}\\cdot Z\\cdot K_t$ (m³/ca).'
              },
              {
                type: 'table',
                title: 'Biện pháp tăng năng suất máy ủi',
                head: ['Biện pháp', 'Nội dung'],
                rows: [
                  ['Đào kiểu rãnh', 'Mỗi rãnh rộng bằng lưỡi ủi, sâu 0,6 – 1 m, để lại bờ đất hai bên rộng 0,4 – 0,6 m, sau đó gạt nốt bờ rãnh; tránh đất rơi vãi hai bên bàn gạt'],
                  ['Đào xuống dốc', 'Khi sạt sườn dốc (đồi): chiều dày lớp đào, tốc độ, khối lượng đất trước bàn gạt đều tăng, sức cản giảm'],
                  ['Lắp thêm hai cánh vào bàn gạt', 'Tránh đất rơi vãi khi vận chuyển'],
                  ['Chạy dật lùi khi về vị trí đào mới', 'Tránh quay đầu'],
                  ['Đào song hành', 'Hai hay ba máy ủi chạy song hành hoặc so le, cách nhau 0,3 – 0,5 m']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c4.5',
        title: '4.5. Thi công đào đất bằng máy cạp',
        sections: [
          {
            id: 'c4.5.1',
            title: 'Đặc điểm và phạm vi áp dụng',
            source: 'Slide Ch4 tr.35–37',
            blocks: [
              {
                type: 'concept',
                title: 'Đặc điểm',
                html: '<ul><li>Làm đất rất khỏe, năng suất cao; kích thước và trọng lượng tương đối nhỏ; làm việc độc lập.</li><li>Vừa đào vừa chuyển đất đến nơi đắp hoặc đổ, san mặt bằng, đầm sơ bộ nền đất. Không leo được dốc lớn.</li><li><b>4 giai đoạn:</b> cạp đất chứa vào thùng → đến nơi đổ → rải đất → quay về vị trí đào.</li><li>Đào được đất cấp I, II (mềm); đất cấp III, IV phải làm tơi trước.</li></ul>'
              },
              {
                type: 'table',
                title: 'Thông số máy cạp',
                head: ['Thông số', 'Giá trị'],
                rows: [
                  ['Dung tích thùng', '1,5 – 40 m³; thông dụng trong xây dựng và thủy lợi 3 – 15 m³'],
                  ['Chiều rộng lưỡi cắt b', '1,65 – 2,75 m'],
                  ['Chiều sâu cắt mỗi lượt h_đào', '0,12 – 0,32 m (tùy đất rắn hay mềm, tơi hay chặt)'],
                  ['Chiều cao lớp đất rải h_rải', '0,22 – 0,55 m'],
                  ['Cự ly vận chuyển tốt nhất', '500 – 800 m']
                ]
              },
              {
                type: 'table',
                title: 'Chọn dung tích thùng theo cự ly vận chuyển trung bình',
                head: ['Cự ly L', 'Dung tích q'],
                rows: [
                  ['L ≤ 300 m', 'q ≤ 3 m³'],
                  ['L = 400 – 500 m', 'q = 6 – 8 m³'],
                  ['L > 500 m', 'q > 10 m³']
                ],
                html: 'Phạm vi áp dụng: san nền cả khu vực xây dựng lớn, đào kênh, đắp đập đất, bóc lớp thực vật.'
              },
              {
                type: 'table',
                title: 'Cự ly vận chuyển lớn nhất của máy cạp',
                head: ['Loại máy', 'Dung tích thùng', 'Cự ly lớn nhất (m)'],
                rows: [
                  ['Loại phải kéo', '5 m³', '300'],
                  ['Loại phải kéo', '6 m³', '500'],
                  ['Loại phải kéo', '8 m³', '500 – 600'],
                  ['Loại phải kéo', '10 m³', '600 – 750'],
                  ['Loại phải kéo', '15 m³', '800 – 1000'],
                  ['Loại tự hành', '6 – 8 m³', '1500'],
                  ['Loại tự hành', '10 m³', '2000'],
                  ['Loại tự hành', '15 m³ và > 15 m³', '3000']
                ]
              }
            ]
          },
          {
            id: 'c4.5.2',
            title: 'Kỹ thuật đào đất bằng máy cạp',
            source: 'Slide Ch4 tr.38–44',
            blocks: [
              {
                type: 'compare',
                title: 'Ba sơ đồ cắt đất',
                head: ['Sơ đồ', 'Loại đất', 'Cách cắt'],
                rows: [
                  ['Hình thang', 'Đất cát, giữa các hạt không có lực dính', 'Cắt đều chiều sâu h_đ suốt chiều dài cắt'],
                  ['Hình tam giác', 'Đất dính', 'Lưỡi cắt vào đất rồi nâng dần lên, đưa đất vào thùng nhờ sức nặng của đất'],
                  ['Hình răng cưa', 'Đất quá dính', 'Nhấc lưỡi lên rồi hạ xuống (lắc lưỡi) vì cắt hình thang đất không vào được thùng']
                ]
              },
              {
                type: 'table',
                title: 'Bốn sơ đồ vận hành máy cạp',
                head: ['Sơ đồ', 'Ghi chú'],
                rows: [
                  ['Hình elip', 'Cạp đất → vận chuyển → rải đất → trở về vị trí đào theo vòng elip'],
                  ['Hình số tám', 'Hai vùng đào và đắp bố trí theo hình số 8'],
                  ['Dích dắc (zích zắc)', 'Các vị trí đào, đắp bố trí so le'],
                  ['Con thoi', 'Máy chạy qua lại giữa các vị trí']
                ]
              },
              {
                type: 'formula',
                title: 'Chiều dài cạp đất và chiều dài rải đất',
                tex: 'l_{\\text{đào}} = \\frac{q\\,K_s}{b\\,h_{\\text{đ}}\\,\\rho_0},\\qquad L_{\\text{đào}} = l_{\\text{đào}} + 0{,}5\\ \\text{m},\\qquad l_{\\text{rải}} = \\frac{q\\,K_s}{h_{\\text{rải}}\\,b}',
                symbols: [
                  ['q', 'Thể tích thùng chứa', 'm³'],
                  ['K_s', 'Hệ số xúc đất (đầy vơi của thùng): đất cát 0,8; đất sét, á sét 1,0', '–'],
                  ['b', 'Chiều rộng lưỡi gọt đất', 'm'],
                  ['h_{\\text{đ}}', 'Chiều sâu đào (cắt) đất', 'm'],
                  ['\\rho_0', 'Hệ số tơi ban đầu của đất', '–'],
                  ['h_{\\text{rải}}', 'Chiều cao lớp đất rải', 'm']
                ],
                html: 'Để gầu ăn sâu xuống, máy cạp phải chạy thêm một đoạn 0,5 m nên chiều dài cạp thực tế là $l_{\\text{đào}} + 0{,}5$ m.'
              }
            ]
          },
          {
            id: 'c4.5.3',
            title: 'Năng suất máy cạp',
            source: 'Slide Ch4 tr.45–46',
            blocks: [
              {
                type: 'formula',
                title: 'Năng suất kỹ thuật và thực dụng của máy cạp',
                tex: 'N_{KT} = q\\cdot n\\cdot K_s\\cdot\\frac{1}{\\rho_0}\\ (\\text{m}^3/\\text{h}),\\quad n = \\frac{60}{T_{ck}},\\quad T_{ck} = t_0 + \\frac{l_1}{v_1} + \\frac{l_2}{v_2} + \\frac{l_3}{v_3} + \\frac{l_4}{v_4}',
                symbols: [
                  ['q', 'Thể tích thùng chứa (slide ký hiệu V)', 'm³'],
                  ['n', 'Số chu kỳ hoạt động trong một giờ', 'lần/h'],
                  ['l_1 \\ldots l_4', 'Quãng đường cạp, vận chuyển, rải đất, trở về', 'm'],
                  ['v_1 \\ldots v_4', 'Vận tốc tương ứng', 'm/s'],
                  ['t_0', 'Thời gian quay máy, nâng hạ lưỡi cắt, sang số', 's']
                ],
                html: 'Vì n là số chu kỳ trong <b>một giờ</b> nên $T_{ck}$ trong $n = 60/T_{ck}$ phải đổi ra <b>phút</b> (tính các thành phần bằng giây rồi chia 60). Năng suất thực dụng $N_{TD} = N_{KT}\\cdot Z\\cdot K_t$ (m³/ca), $K_t = 0{,}8 – 0{,}85$.'
              },
              {
                type: 'table',
                title: 'Biện pháp tăng năng suất máy cạp',
                head: ['Biện pháp'],
                rows: [
                  ['Cho máy vừa cạp đất vừa xuống dốc (độ dốc 5 – 7°)'],
                  ['Cho máy làm việc với h_đào lớn nhất có thể'],
                  ['Tăng sức kéo cho máy'],
                  ['San phẳng đường đi'],
                  ['Chọn máy cạp phù hợp với đoạn đường vận chuyển'],
                  ['Xới tơi đất cứng trước']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c4.6',
        title: '4.6. Sự cố khi đào đất',
        sections: [
          {
            id: 'c4.6.1',
            title: 'Các sự cố thường gặp',
            source: 'Slide Ch4 tr.47',
            blocks: [
              {
                type: 'concept',
                title: 'Danh sách sự cố (theo slide)',
                html: '<ol><li>Sập, sụt vách hố đào.</li><li>Gặp mưa khi đang thi công đào đất.</li><li>Gặp túi bùn trong hố móng.</li><li>Gặp đá mồ côi.</li><li>Gặp mạch ngầm có cát chảy.</li><li>Đào phải vật ngầm.</li><li>Đào móng trong trường hợp công trình xây chen.</li></ol>'
              },
              {
                type: 'note',
                html: 'Slide chỉ liệt kê tên các sự cố, không nêu cách xử lý. Cách đào khi có nước ngầm, cát chảy, bùn chảy xem mục 4.1, 4.2; chống vách xem Chương 3.'
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c4-f1', front: 'Đào thủ công hố móng sâu > 1,5 m và rộng thì đào theo kiểu nào?', back: 'Đào theo bậc thang.', source: 'Slide Ch4 tr.3' },
      { id: 'c4-f2', front: 'Mái dốc khi đào trong lớp cát chảy dày mà không hạ mực nước ngầm?', back: 'm = 3, kết hợp chống bằng cọc tre, phên nứa, rơm rạ.', source: 'Slide Ch4 tr.7' },
      { id: 'c4-f3', front: 'Máy đào gầu thuận: cấp đất và dung tích gầu?', back: 'Đất cấp II – IV; gầu 0,5 – 2 m³; máy và xe đứng ở cốt đáy hố.', source: 'Slide Ch4 tr.9' },
      { id: 'c4-f4', front: 'Máy đào gầu nghịch áp dụng cho hố móng sâu bao nhiêu?', back: 'Hố móng nông h ≤ 4 m.', source: 'Slide Ch4 tr.20' },
      { id: 'c4-f5', front: 'Gầu nghịch đào dọc và đào ngang theo chiều rộng hố E?', back: 'Đào dọc khi E ≤ 3 m (máy lùi); đào ngang khi E > 3 m.', source: 'Slide Ch4 tr.22' },
      { id: 'c4-f6', front: 'Máy đào gầu dây dùng cho loại hố và đất nào?', back: 'Hố móng lớn, sâu, có nước ngầm; đất cấp I – II.', source: 'Slide Ch4 tr.23' },
      { id: 'c4-f7', front: 'Công thức năng suất kỹ thuật máy đào một gầu?', back: '$N_{KT} = 60\\,n\\,q\\,K_1K_2/\\rho_0$ (m³/h), $n = 60/T_{ck}$.', source: 'Slide Ch4 tr.26' },
      { id: 'c4-f8', front: 'Hệ số K₂ của máy đào gầu thuận, gầu dây, gầu nghịch?', back: 'Gầu thuận K₂ = 1; gầu dây, gầu nghịch K₂ < 1.', source: 'Slide Ch4 tr.26' },
      { id: 'c4-f9', front: 'Hệ số sử dụng thời gian Kt của máy đào?', back: '0,8 – 0,85.', source: 'Slide Ch4 tr.28' },
      { id: 'c4-f10', front: 'Điều kiện chiều sâu khoang đào để máy đứng dưới đổ đất lên xe đứng trên bờ?', back: '$H_k = h_{max} - (h_{xe} + 0{,}8)$ m.', source: 'Slide Ch4 tr.18' },
      { id: 'c4-f11', front: 'Máy ủi: cấp đất, chiều cao đắp, cự ly vận chuyển thích hợp?', back: 'Đất cấp I – III; đắp nền cao 1 – 1,5 m; cự ly 30 – 50 m.', source: 'Slide Ch4 tr.29' },
      { id: 'c4-f12', front: 'Bốn sơ đồ vận hành máy ủi?', back: 'Tiến lùi (thẳng về lùi), tiến quay, đào bậc, số tám.', source: 'Slide Ch4 tr.30–31' },
      { id: 'c4-f13', front: 'Máy ủi đào kiểu rãnh: kích thước rãnh và bờ?', back: 'Rãnh rộng bằng lưỡi ủi, sâu 0,6 – 1 m; bờ hai bên rộng 0,4 – 0,6 m.', source: 'Slide Ch4 tr.33' },
      { id: 'c4-f14', front: 'Đào song hành bằng máy ủi: khoảng cách giữa các máy?', back: '0,3 – 0,5 m (2 – 3 máy chạy song hành hoặc so le).', source: 'Slide Ch4 tr.34' },
      { id: 'c4-f15', front: 'Máy cạp: chiều rộng lưỡi cắt, chiều sâu cắt, chiều cao lớp rải?', back: 'b = 1,65 – 2,75 m; h_đào = 0,12 – 0,32 m; h_rải = 0,22 – 0,55 m.', source: 'Slide Ch4 tr.36' },
      { id: 'c4-f16', front: 'Cự ly vận chuyển tốt nhất của máy cạp?', back: '500 – 800 m.', source: 'Slide Ch4 tr.36' },
      { id: 'c4-f17', front: 'Chiều dài cạp đất thực tế của máy cạp?', back: '$L_{\\text{đào}} = \\frac{qK_s}{b h_{\\text{đ}} \\rho_0} + 0{,}5$ m.', source: 'Slide Ch4 tr.44' },
      { id: 'c4-f18', front: 'Sơ đồ cắt đất của máy cạp cho đất cát, đất dính, đất quá dính?', back: 'Cát: hình thang; dính: tam giác; quá dính: răng cưa.', source: 'Slide Ch4 tr.38–39' },
      { id: 'c4-f19', front: 'Bốn sơ đồ vận hành máy cạp?', back: 'Elip, số tám, dích dắc, con thoi.', source: 'Slide Ch4 tr.40–43' },
      { id: 'c4-f20', front: 'Hệ số xúc đất Ks của máy cạp?', back: 'Đất cát 0,8; đất sét, á sét 1,0.', source: 'Slide Ch4 tr.44' }
    ]
  },
/* ===================================================================
     CHƯƠNG 5. THI CÔNG ĐẮP VÀ ĐẦM ĐẤT – nguồn: Slide KTTC1 Ch5
     =================================================================== */
  {
    id: 'c5',
    number: 5,
    title: 'Thi công đắp và đầm đất',
    source: 'Slide KTTC1 Ch5',
    summary: 'Yêu cầu đất đắp và kỹ thuật đắp; bản chất đầm đất và ảnh hưởng của độ ẩm; đầm thủ công; các loại máy đầm (lăn nhẵn, chân cừu, đầm chày, bánh hơi, đầm rung); kỹ thuật đầm máy; kiểm tra độ chặt.',
    lessons: [
      {
        id: 'c5.1',
        title: '5.1. Thi công đắp đất và bản chất của đầm đất',
        sections: [
          {
            id: 'c5.1.1',
            title: 'Đất dùng để đắp và kỹ thuật đắp',
            source: 'Slide Ch5 tr.2–3',
            blocks: [
              {
                type: 'concept',
                title: 'Yêu cầu đất dùng để đắp',
                html: '<p>Đảm bảo cường độ, không lẫn tạp chất, có độ ẩm thích hợp, khi đầm nén nhanh chóng đạt độ chặt thiết kế.</p><p>Kỹ thuật đắp gồm: xử lý mặt bằng được đắp → kiểm tra độ ẩm của đất trước khi đắp → đổ đất thành từng lớp (độ dày phù hợp thiết bị đầm) rồi đầm.</p>'
              },
              {
                type: 'table',
                title: 'Đắp khi đất không đồng nhất',
                head: ['Trường hợp', 'Quy định'],
                rows: [
                  ['Nguyên tắc chung', 'Đắp riêng theo từng lớp, đảm bảo thoát được nước trong khối đắp'],
                  ['Thứ tự lớp', 'Đất khó thoát nước đắp ở dưới, đất dễ thoát nước đắp ở trên; mặt lớp đất khó thoát nước có độ dốc 0,04 – 1 để nước không ứ đọng'],
                  ['Lớp dễ thoát nước nằm dưới lớp không thoát nước', 'Chiều dày lớp thoát nước phải lớn hơn chiều dày mao dẫn'],
                  ['Chỉ có một loại đất khó thoát nước', 'Đắp xen kẽ các lớp mỏng đất dễ thoát nước']
                ],
                html: 'Độ dốc "0,04 – 1" chép đúng theo slide.'
              }
            ]
          },
          {
            id: 'c5.1.2',
            title: 'Bản chất của đầm đất và ảnh hưởng của độ ẩm',
            source: 'Slide Ch5 tr.4',
            blocks: [
              {
                type: 'concept',
                title: 'Bản chất của đầm đất',
                html: '<p>Dùng tải trọng (thiết bị đầm) tác dụng lên mặt đất, ép đẩy không khí và nước trong đất ra ngoài, làm tăng độ chặt, tăng mật độ hạt trong một đơn vị thể tích, tạo kết cấu mới, nhờ đó cường độ đất tăng và biến dạng giảm so với trước khi đầm.</p>'
              },
              {
                type: 'compare',
                title: 'Ảnh hưởng của độ ẩm đến hiệu quả đầm',
                head: ['Trạng thái đất', 'Hiệu quả đầm'],
                rows: [
                  ['Đất khô', 'Khó đầm'],
                  ['Đất ướt', 'Khó đạt độ chặt thiết kế'],
                  ['Đất đủ ẩm', 'Độ ẩm thích hợp nhất, đầm hiệu quả']
                ],
                html: 'Độ ẩm là nhân tố quan trọng nhất ảnh hưởng trực tiếp đến hiệu quả đầm nén.'
              }
            ]
          }
        ]
      },
      {
        id: 'c5.2',
        title: '5.2. Đầm đất thủ công',
        sections: [
          {
            id: 'c5.2.1',
            title: 'Dụng cụ đầm thủ công',
            source: 'Slide Ch5 tr.5–6',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh các loại đầm thủ công',
                head: ['Loại đầm', 'Kích thước', 'Trọng lượng / số người'],
                rows: [
                  ['Đầm gỗ 2 người', 'Đáy Ø0,25 – 0,3 m; thân cao 50 – 60 cm; 4 tay cầm cao 60 cm hoặc 4 dây kéo', '2 người'],
                  ['Đầm gỗ 4 người', 'Thân cao 60 – 70 cm; đáy Ø0,3 – 0,35 m; 4 cán ngang', '4 người'],
                  ['Đầm gang', 'Theo hình vẽ slide', '5 – 8 kg, một người đầm'],
                  ['Đầm bê tông', 'Ø0,35 – 0,4 m; cao 0,4 – 0,5 m; 4 thanh ngang', '70 – 140 kg, 4 – 8 người']
                ],
                html: 'Slide ghi đường kính đáy đầm gỗ 4 người là "0,3 – 0,35cm"; theo hình vẽ (300 – 350 mm) giá trị đúng là 0,3 – 0,35 m.'
              }
            ]
          },
          {
            id: 'c5.2.2',
            title: 'Kỹ thuật đầm thủ công',
            source: 'Slide Ch5 tr.7',
            blocks: [
              {
                type: 'table',
                title: 'Chiều dày lớp đất rải theo trọng lượng đầm',
                head: ['Trọng lượng đầm', 'Chiều dày lớp đất'],
                rows: [
                  ['5 – 10 kg', '10 cm'],
                  ['30 – 40 kg', '15 cm'],
                  ['60 – 70 kg', '20 cm'],
                  ['75 – 100 kg', '25 cm']
                ]
              },
              {
                type: 'process',
                title: 'Trình tự đầm đất thủ công',
                steps: [
                  { title: 'Rải đất', text: 'Rải đất thành từng lớp mỏng tùy trọng lượng đầm; trong khi rải phải vệ sinh đất.' },
                  { title: 'Điều chỉnh độ ẩm', text: 'Điều chỉnh độ ẩm của đất đến mức thích hợp nhất.' },
                  { title: 'Đầm', text: 'Nâng đầm lên 30 – 40 cm rồi cho rơi tự do; nhát sau đè lên nhát trước một nửa nhát đầm.' },
                  { title: 'Chia tổ', text: 'Nhiều tổ đầm, mỗi tổ phụ trách một khu vực.' },
                  { title: 'Lặp lớp', text: 'Đầm nhiều lượt đến khi đạt độ chặt thiết kế rồi rải lớp tiếp theo, cứ thế đến độ cao thiết kế.' }
                ]
              },
              {
                type: 'exam',
                html: 'Nhớ: nâng đầm <b>30 – 40 cm</b>, nhát sau đè <b>một nửa</b> nhát trước.'
              }
            ]
          }
        ]
      },
      {
        id: 'c5.3',
        title: '5.3. Đầm đất cơ giới',
        sections: [
          {
            id: 'c5.3.1',
            title: 'Các loại máy đầm',
            source: 'Slide Ch5 tr.8–18',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh 5 loại máy đầm',
                head: ['Loại đầm', 'Tải trọng', 'Loại đất', 'Chiều dày lớp', 'Số lượt'],
                rows: [
                  ['Lăn nhẵn mặt (xe lu)', '4 – 20 T', 'Đất rời hoặc ít dính (cát pha sét)', '10 – 30 cm', '8 – 10'],
                  ['Lăn chân cừu (có vấu)', '5 – 10 T', 'Đất dính (sét, sét pha cát) hoặc đất rời hạt nhỏ; mặt rải không phẳng, đất vón cục', '10 – 40 cm (nên bằng 1,5 lần chiều dài vấu)', '8 – 12'],
                  ['Đầm chày (đầm nện)', 'Quả nặng 1,5 – 4 T, rơi từ 2 – 3 m', 'Gia cường nền hố móng hẹp', '1 – 2 m', '4 – 6'],
                  ['Bánh hơi', 'Rơ moóc 1 – 2 trục, mỗi trục 4 – 6 bánh, có hộp tải trọng', 'Cả đất dính và đất rời', '25 – 50 cm', '4 – 6 (đất rời), 5 – 8 (đất dính)'],
                  ['Chấn động (đầm rung)', 'Tần số cao, biên độ nhỏ, động cơ lệch tâm', 'Đất rời', 'Cát 0,3 – 1,5 m; sỏi cuội 1 – 1,2 m', '–']
                ]
              },
              {
                type: 'concept',
                title: 'Ghi chú từng loại',
                html: '<ul><li><b>Lăn nhẵn mặt:</b> quả lăn có thể chứa cát hay nước, kéo bởi máy kéo. Hiện tượng "nổi sóng", "lùng bùng": đầm nhẹ trước, nặng sau, nhiều lần.</li><li><b>Chân cừu:</b> nhược điểm dễ phá vỡ cấu trúc đất.</li><li><b>Đầm chày:</b> quả nặng bằng thép hay bê tông gắn vào cần máy đào hay cần trục.</li><li><b>Bánh hơi:</b> hiệu quả đầm tăng so với lăn nhẵn. Sơ đồ quay tròn: đầm lăn máy kéo, đoạn làm việc dài (nền đắp rộng > 10 m); sơ đồ tiến lùi: đầm tự hành, đoạn làm việc ngắn.</li><li><b>Đầm rung:</b> tần số dao động hạt đất bằng tần số dao động của máy thì hiệu quả cao nhất; gồm rung mặt và rung sâu.</li></ul>'
              }
            ]
          },
          {
            id: 'c5.3.2',
            title: 'Công thức liên quan đến máy đầm',
            source: 'Slide Ch5 tr.9–14',
            blocks: [
              {
                type: 'formula',
                title: 'Số lượt đầm của đầm chân cừu',
                tex: 'n = K\\,\\frac{F}{m\\,f}',
                symbols: [
                  ['m', 'Số vấu', 'vấu'],
                  ['F', 'Diện tích một vòng lăn của quả lăn', 'm²'],
                  ['f', 'Diện tích một vấu', 'm²'],
                  ['K', 'Hệ số đầm, 1,3 – 1,5', '–']
                ],
                html: 'Quả lăn đường kính D, chiều dài B thì một vòng lăn quét diện tích $F = \\pi D B$. F và f phải cùng đơn vị.'
              },
              {
                type: 'formula',
                title: 'Chiều dày lớp đất rải tốt nhất khi đầm lăn nhẵn',
                tex: 'h_0 = 0{,}28\\,\\frac{W}{W_0}\\sqrt{qR}\\ \\text{(đất dính)};\\qquad h_0 = 0{,}35\\,\\frac{W}{W_0}\\sqrt{qR}\\ \\text{(đất rời)}',
                symbols: [
                  ['W_0', 'Độ ẩm thích hợp của đất', '%'],
                  ['W', 'Độ ẩm thực tế của đất khi đầm', '%']
                ],
                html: 'Slide không giải thích ký hiệu q và R trong công thức này.'
              },
              {
                type: 'formula',
                title: 'Ứng suất trên mặt đất dưới quả lăn',
                tex: '\\sigma_{max} = \\sqrt{\\frac{qE}{R}}',
                symbols: [
                  ['\\sigma_{max}', 'Ứng suất lớn nhất trên mặt đất đầm', '–'],
                  ['\\sigma_{\\text{đ}}', 'Cường độ cực hạn của đất', '–']
                ],
                html: 'Ứng suất $\\sigma_{max}$ không nên lớn quá cường độ cực hạn của đất $\\sigma_{\\text{đ}}$. Slide không giải thích ký hiệu q, E, R.'
              },
              {
                type: 'formula',
                title: 'Xung lực của đầm chày',
                tex: 'I = \\frac{m}{F}\\sqrt{2gH}\\ (\\text{Ns/m}^2)',
                symbols: [
                  ['m', 'Khối lượng quả đầm', 'kg'],
                  ['H', 'Độ cao rơi', 'm'],
                  ['g', 'Gia tốc trọng trường', 'm/s²'],
                  ['F', 'Diện tích tiếp xúc với đất', 'm²']
                ]
              }
            ]
          },
          {
            id: 'c5.3.3',
            title: 'Kỹ thuật đầm bằng máy',
            source: 'Slide Ch5 tr.19',
            blocks: [
              {
                type: 'process',
                title: 'Kỹ thuật đầm đất bằng máy',
                steps: [
                  { title: 'Rải đất', text: 'Rải đất thành từng lớp, vệ sinh đất.' },
                  { title: 'Độ ẩm', text: 'Điều chỉnh độ ẩm của đất cho phù hợp.' },
                  { title: 'Sơ đồ đầm', text: 'Thiết bị đầm chạy theo một sơ đồ nhất định; đường đầm sau đè lên đường trước 15 – 25 cm.' },
                  { title: 'Tải và tốc độ', text: 'Tăng tải đầm từ từ. Lượt đầu và hai lượt cuối đầm chậm 2 – 2,5 km/h; các lượt giữa nhanh hơn 8 – 10 km/h.' },
                  { title: 'Kiểm soát', text: 'Đường đầm không quá dài (đất dễ khô); ứng suất đầm nhỏ hơn cường độ chịu tải lớn nhất của đất.' }
                ]
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp',
                items: [
                  'Nhầm vệt chồng của đầm máy (15 – 25 cm) với vệt chồng của đầm bàn bê tông (3 – 5 cm).',
                  'Đầm nhanh ngay từ lượt đầu: lượt đầu và hai lượt cuối phải chậm 2 – 2,5 km/h.',
                  'Đường đầm quá dài làm đất khô, phải tăng số lần đầm hoặc tưới nước.',
                  'Ứng suất đầm vượt cường độ đất, phá hoại nền.'
                ]
              }
            ]
          },
          {
            id: 'c5.3.4',
            title: 'Kiểm tra độ chặt và độ ẩm của đất đã đầm',
            source: 'Slide Ch5 tr.20',
            blocks: [
              {
                type: 'concept',
                title: 'Nguyên lý',
                html: '<p>Sau khi đầm khoảng <b>300 – 400 m³</b> lấy một mẫu đất bằng dao đai (dao vòng) thể tích khoảng <b>1000 cm³</b>. Cân, rồi sấy khô đến khi khối lượng không đổi.</p>'
              },
              {
                type: 'formula',
                title: 'Dung trọng khô và độ ẩm',
                tex: '\\gamma_{\\text{khô}} = \\frac{q_{\\text{khô}}}{V};\\qquad W = \\frac{G_{\\text{ẩm}} - G_{\\text{khô}}}{G_{\\text{khô}}}\\cdot 100\\%',
                symbols: [
                  ['q_{\\text{khô}}', 'Khối lượng mẫu sau khi sấy khô', 'g'],
                  ['V', 'Thể tích dao đai', 'cm³'],
                  ['G_{\\text{ẩm}}', 'Khối lượng mẫu ẩm', 'g']
                ]
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c5-f1', front: 'Nhân tố quan trọng nhất ảnh hưởng đến hiệu quả đầm đất?', back: 'Độ ẩm của đất.', source: 'Slide Ch5 tr.4' },
      { id: 'c5-f2', front: 'Đắp đất không đồng nhất: lớp nào ở dưới?', back: 'Đất khó thoát nước ở dưới, đất dễ thoát nước ở trên.', source: 'Slide Ch5 tr.3' },
      { id: 'c5-f3', front: 'Đầm gang nặng bao nhiêu? Đầm bê tông?', back: 'Gang 5 – 8 kg (1 người); bê tông 70 – 140 kg (4 – 8 người).', source: 'Slide Ch5 tr.6' },
      { id: 'c5-f4', front: 'Chiều dày lớp đất theo trọng lượng đầm thủ công?', back: '5 – 10 kg: 10 cm; 30 – 40 kg: 15 cm; 60 – 70 kg: 20 cm; 75 – 100 kg: 25 cm.', source: 'Slide Ch5 tr.7' },
      { id: 'c5-f5', front: 'Đầm thủ công: nâng đầm bao cao, nhát sau đè nhát trước bao nhiêu?', back: 'Nâng 30 – 40 cm; nhát sau đè một nửa nhát trước.', source: 'Slide Ch5 tr.7' },
      { id: 'c5-f6', front: 'Đầm lăn nhẵn mặt: tải trọng, chiều dày lớp, số lượt?', back: '4 – 20 T; 10 – 30 cm; 8 – 10 lượt.', source: 'Slide Ch5 tr.8' },
      { id: 'c5-f7', front: 'Đầm chân cừu: tải trọng, chiều dày lớp, số lượt?', back: '5 – 10 T; 10 – 40 cm; 8 – 12 lượt.', source: 'Slide Ch5 tr.11' },
      { id: 'c5-f8', front: 'Công thức số lượt đầm chân cừu?', back: '$n = K\\frac{F}{m f}$, K = 1,3 – 1,5.', source: 'Slide Ch5 tr.12' },
      { id: 'c5-f9', front: 'Chiều dày lớp đất rải khi đầm chân cừu nên bằng?', back: '1,5 lần chiều dài vấu đầm.', source: 'Slide Ch5 tr.12' },
      { id: 'c5-f10', front: 'Đầm chày: trọng lượng quả nặng, độ cao rơi, chiều dày lớp, số lượt?', back: '1,5 – 4 T; rơi 2 – 3 m; lớp 1 – 2 m; 4 – 6 lượt.', source: 'Slide Ch5 tr.13' },
      { id: 'c5-f11', front: 'Đầm bánh hơi: chiều dày lớp và số lượt?', back: '25 – 50 cm; 4 – 6 lượt (đất rời), 5 – 8 lượt (đất dính).', source: 'Slide Ch5 tr.15' },
      { id: 'c5-f12', front: 'Đầm rung đầm được lớp dày bao nhiêu?', back: 'Cát 0,3 – 1,5 m; sỏi cuội 1 – 1,2 m (đất rời).', source: 'Slide Ch5 tr.18' },
      { id: 'c5-f13', front: 'Kỹ thuật đầm máy: vệt chồng và tốc độ?', back: 'Đè 15 – 25 cm; lượt đầu và 2 lượt cuối 2 – 2,5 km/h, lượt giữa 8 – 10 km/h.', source: 'Slide Ch5 tr.19' },
      { id: 'c5-f14', front: 'Kiểm tra độ chặt: bao nhiêu m³ lấy 1 mẫu, dao đai thể tích bao nhiêu?', back: '300 – 400 m³ lấy 1 mẫu; dao đai khoảng 1000 cm³.', source: 'Slide Ch5 tr.20' },
      { id: 'c5-f15', front: 'Sơ đồ quay tròn của đầm bánh hơi áp dụng khi nào?', back: 'Đầm lăn máy kéo, đoạn làm việc dài (nền đắp rộng > 10 m). Sơ đồ tiến lùi: đầm tự hành, đoạn ngắn.', source: 'Slide Ch5 tr.16–17' }
    ]
  },
/* ===================================================================
     CHƯƠNG 6. THI CÔNG CỌC ĐÓNG VÀ VÁN CỪ – nguồn: Slide KTTC1 Ch6
     =================================================================== */
  {
    id: 'c6',
    number: 6,
    title: 'Thi công cọc đóng và ván cừ',
    source: 'Slide KTTC1 Ch6',
    summary: 'Các loại cọc và cừ; giá búa và búa đóng cọc; chọn búa, chế tạo, vận chuyển, lắp cọc; kỹ thuật đóng cọc và độ chối; đóng ván cừ; sự cố khi đóng cọc.',
    lessons: [
      {
        id: 'c6.1',
        title: '6.1. Các loại cọc và ván cừ',
        sections: [
          {
            id: 'c6.1.1',
            title: 'Cọc tre, cọc gỗ, cọc bê tông cốt thép',
            source: 'Slide Ch6 tr.2–9',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh các loại cọc',
                head: ['Tiêu chí', 'Cọc tre', 'Cọc gỗ', 'Cọc BTCT'],
                rows: [
                  ['Công dụng', 'Chủ yếu gia cố nền; đất ẩm ướt, mực nước ngầm cao và ít thay đổi', 'Gia cố nền; đất ẩm ướt quanh năm; trụ cầu gỗ nhỏ', 'Chế tạo tại xưởng hoặc hiện trường, đóng hay ép xuống đất; mỗi cọc chịu 10 – 60 tấn'],
                  ['Vật liệu', 'Tre già trên 2 năm tuổi, tươi, thẳng', 'Gỗ tốt (thông, dẻ, muồng, tràm…), còn tươi', 'Bê tông cốt thép'],
                  ['Kích thước', 'Dài 2 – 3 m, đường kính ≥ 60 mm', 'Đường kính 20 – 30 cm; làm dài hơn thiết kế khoảng 0,5 m; độ võng ≤ 1% chiều dài và ≤ 12 cm', 'Vuông 150×150 đến 400×400 mm hoặc tròn D300, D350; chiều dài theo thiết kế'],
                  ['Gia công đầu, mũi', 'Đầu trên cưa cách mấu 50 mm; đầu dưới vát nhọn, cưa cách mấu 200 mm, không phạm vào mấu', 'Mũi vát nhọn hình chóp 3 – 4 cạnh, cao 1,5 – 2 lần đường kính; gọt mỗi đoạn 10 cm ở đầu mũi; đóng qua lớp đất rắn thì bọc mũi thép', 'Bãi đúc phẳng, khuôn thẳng phẳng có bôi chống dính, đổ bê tông liên tục; vận chuyển cẩu lắp tránh sứt mẻ'],
                  ['Tuổi thọ', 'Chôn trong đất ẩm ướt thường xuyên trên 50 năm', '–', '–']
                ]
              }
            ]
          },
          {
            id: 'c6.1.2',
            title: 'Ván cừ gỗ và ván cừ thép',
            source: 'Slide Ch6 tr.6–8',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh ván cừ gỗ và ván cừ thép',
                head: ['Tiêu chí', 'Ván cừ gỗ', 'Ván cừ thép'],
                rows: [
                  ['Công dụng', 'Chống sạt lở vách đất, làm hàng rào, vòng vây chống thấm', 'Tường chống thấm bảo vệ hố móng, chống sạt lở; tường ngăn nước ngầm, chịu áp lực đất rất lớn'],
                  ['Kích thước', 'Dày tối thiểu 70 mm; rộng 100 – 150 mm; dài hơn thiết kế 0,3 – 0,5 m (đóng xong cưa phẳng)', 'Dày 8 – 16 mm; dài 12 – 25 m'],
                  ['Yêu cầu', 'Gỗ tươi; đầu dưới vát chéo; mộng vuông hoặc tam giác', 'Sơn chống rỉ trước khi đóng'],
                  ['Các loại', '–', 'Cừ phẳng, cừ khum, cừ Larssen']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c6.2',
        title: '6.2. Thiết bị đóng cọc',
        sections: [
          {
            id: 'c6.2.1',
            title: 'Giá búa',
            source: 'Slide Ch6 tr.10–12',
            blocks: [
              {
                type: 'concept',
                title: 'Giá búa cần trục',
                html: '<p>Cần trục, máy đào có gắn thiết bị làm giá búa, hoặc máy đóng cọc loại giá búa: cơ động, tự hành cao, đứng một vị trí đóng được nhiều cọc và đóng được cọc nghiêng. Các bộ phận: ống đứng, ống dẫn hướng của búa, ống chống chéo, búa, cọc.</p>'
              }
            ]
          },
          {
            id: 'c6.2.2',
            title: 'Các loại búa đóng cọc',
            source: 'Slide Ch6 tr.13–18',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh 4 loại búa đóng cọc',
                head: ['Tiêu chí', 'Búa treo', 'Búa hơi đơn động', 'Búa hơi song động', 'Búa diezen'],
                rows: [
                  ['Nguyên lý', 'Tời nâng búa rồi thả rơi tự do', 'Hơi nước/khí nén nâng chày, chày rơi do trọng lượng bản thân', 'Hơi nước/khí nén nâng chày và nén chày khi rơi', 'Động cơ nổ hai kỳ'],
                  ['Trọng lượng', '500 – 2000 kg', 'Chày 1 – 6 tấn', '200 – 2200 kg (trọng lượng hữu ích chỉ 20 – 30%)', '600 – 1200 kg'],
                  ['Chiều cao nâng/rơi', '2,5 – 4 m', '0,9 – 1,5 m', '–', '0,6 – 1,8 m'],
                  ['Số nhát/phút', '4 – 10', '25 – 30', '200 – 300', '45 – 100'],
                  ['Phạm vi', 'Khối lượng cọc tương đối nhỏ', 'Cọc bê tông dài, nặng; cọc ống Ø < 55 cm; trọng lượng búa ≥ trọng lượng cọc', 'Hạ tường cừ, cọc đứng, cọc xiên; tự động, không cần giá búa, ít phá đầu cọc', 'Cọc gỗ, cọc thép, cọc BTCT nhỏ, cọc ống Ø < 45 cm, ván dài tới 8 m']
                ]
              },
              {
                type: 'concept',
                title: 'Búa diezen kiểu cần và kiểu ống',
                html: '<p><b>Kiểu cần:</b> cáp nâng búa, móc búa, hai cần dẫn hướng, quai búa, đầu búa, xi lanh, chốt bơm dầu, pittông, bơm dầu, bệ búa, bộ phận kẹp cọc.</p><p><b>Kiểu ống:</b> xi lanh dẫn hướng, pittông di động, cần bơm dầu, bơm dầu, đáy xi lanh, vấu định tâm búa với cọc, bệ truyền lực, lỗ thoát khí, bình dầu, móc và cáp nâng búa khi khởi động.</p>'
              }
            ]
          }
        ]
      },
      {
        id: 'c6.3',
        title: '6.3. Kỹ thuật đóng cọc bê tông cốt thép',
        sections: [
          {
            id: 'c6.3.1',
            title: 'Chọn búa đóng cọc',
            source: 'Slide Ch6 tr.19–20',
            blocks: [
              {
                type: 'concept',
                title: 'Chọn sơ bộ',
                html: '<p>Chọn sơ bộ búa theo: địa chất, chiều dài cọc cần đóng, mật độ cọc trong một đài.</p>'
              },
              {
                type: 'formula',
                title: 'Năng lượng xung kích và điều kiện chọn búa',
                tex: 'E = \\frac{Q v^2}{2g}\\ (\\text{kGm}),\\qquad E \\ge 25P',
                symbols: [
                  ['Q', 'Trọng lượng phần chày (phần rơi) của búa', 'kG'],
                  ['v', 'Vận tốc chày khi chạm đầu cọc', 'm/s'],
                  ['P', 'Khả năng chịu tải của cọc', 'T']
                ],
                html: 'Chọn búa có $E_{\\text{chọn}} \\ge E_{min} = 25P$ rồi tra bảng thông số giá búa. Khi chày rơi tự do từ độ cao H thì $v^2 = 2gH$ nên $E = QH$.'
              },
              {
                type: 'formula',
                title: 'Hệ số thích dụng của búa',
                tex: 'K = \\frac{M + q + q_1}{E}',
                symbols: [
                  ['M', 'Trọng lượng toàn bộ của búa', 'kg'],
                  ['q', 'Trọng lượng cọc', 'kg'],
                  ['q_1', 'Trọng lượng mũ và đệm cọc', 'kg'],
                  ['E', 'Năng lượng xung kích của búa', 'kG.m']
                ],
                html: 'K phải nằm trong phạm vi Bảng 14. Để đóng cọc có hiệu quả thì $Q_{\\text{búa}} = 1{,}5 – 2\\,q_{\\text{cọc}}$.'
              },
              {
                type: 'table',
                title: 'Bảng 14. Hệ số thích dụng K',
                head: ['Loại búa', 'Cọc gỗ', 'Cọc thép', 'Cọc BTCT'],
                rows: [
                  ['Búa song động, búa diezen kiểu ống', '5', '5,5', '6'],
                  ['Búa đơn động, búa diezen kiểu cột', '3,5', '4', '5'],
                  ['Búa treo', '2', '2,5', '3']
                ]
              },
              {
                type: 'note',
                html: 'File giải đề (câu 5, 20) dùng thêm: E = Qh với búa treo, đơn động; E = 0,9Qh với diezen kiểu ống; E = 0,4Qh với diezen kiểu cần. Slide chỉ ghi E = Qv²/2g; bài tính trên web dùng công thức slide và ghi chú hệ số của giải đề.'
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp khi chọn búa',
                items: [
                  'Lẫn đơn vị: E ≥ 25P với P tính bằng tấn và E bằng kGm (giải đề viết 0,025P với P tính bằng kg, cùng ý nghĩa).',
                  'Tính K bằng trọng lượng phần chày thay vì trọng lượng toàn bộ búa M.',
                  'Quên cộng trọng lượng mũ và đệm cọc q₁.',
                  'Tra nhầm dòng Bảng 14 (diezen kiểu ống cùng dòng búa song động; diezen kiểu cột cùng dòng búa đơn động).'
                ]
              }
            ]
          },
          {
            id: 'c6.3.2',
            title: 'Chế tạo, vận chuyển và lắp cọc vào giá búa',
            source: 'Slide Ch6 tr.21–23',
            blocks: [
              {
                type: 'concept',
                title: 'Chế tạo và vận chuyển cọc',
                html: '<ul><li>Cọc BTCT đúc sẵn trong nhà máy hoặc tại công trường; bãi đúc bằng phẳng, đổ BT hoặc BTCT có bọc thép tấm.</li><li>Diện tích mặt sân đúc: $F = k\\cdot N\\cdot t\\cdot l\\cdot (b + b_1)$ (slide không giải thích các ký hiệu).</li><li>Vận chuyển: treo buộc đúng vị trí móc chờ sẵn trong cọc; đặt cọc trên xe trên hai khúc gỗ ở hai vị trí móc treo; trong công trường vận chuyển bằng cần trục.</li></ul>'
              },
              {
                type: 'process',
                title: 'Lắp cọc vào giá búa',
                steps: [
                  { title: 'Vận chuyển', text: 'Vận chuyển cọc đến vị trí đóng.' },
                  { title: 'Móc cáp', text: 'Móc dây cáp treo cọc (dây 1) vào móc trên của cọc và dây treo búa (dây 2) vào móc dưới của cọc.' },
                  { title: 'Nâng cọc', text: 'Hai tời cùng kéo hai dây lên một lúc để nâng cọc lên cao.' },
                  { title: 'Dựng thẳng', text: 'Dây 2 ngừng kéo, dây 1 tiếp tục kéo để cọc dần về vị trí thẳng đứng và ghép vào giá búa.' }
                ]
              }
            ]
          },
          {
            id: 'c6.3.3',
            title: 'Kỹ thuật đóng cọc và độ chối',
            source: 'Slide Ch6 tr.24–28',
            blocks: [
              {
                type: 'process',
                title: 'Trình tự đóng cọc',
                steps: [
                  { title: 'Định vị', text: 'Định vị và dùng cọc mốc đánh dấu vị trí cọc.' },
                  { title: 'Đưa cọc vào giá', text: 'Đưa cọc vào giá búa, kiểm tra phương hướng, cố định thiết bị giữ cọc.' },
                  { title: 'Đóng nhẹ', text: 'Những nhát búa đầu đóng nhẹ để tiện chỉnh sửa.' },
                  { title: 'Đóng và kiểm tra', text: 'Trong suốt quá trình đóng luôn kiểm tra phương hướng cọc để kịp chỉnh sửa.' },
                  { title: 'Kết thúc', text: 'Cọc chống: đóng đến cao trình thiết kế mũi cọc. Cọc ma sát: đóng đến độ chối thiết kế.' }
                ]
              },
              {
                type: 'compare',
                title: 'Sơ đồ đóng cọc',
                head: ['Sơ đồ', 'Áp dụng'],
                rows: [
                  ['Khóm cọc (xoắn ốc vuông)', 'Cọc dưới móng cột độc lập, móng trụ cầu'],
                  ['Cọc chạy dài', 'Cọc dưới móng băng liên tục, một hay vài hàng cọc song song'],
                  ['Ruộng cọc', 'Cọc dưới móng bè hoặc gia cố nền; đóng từ giữa ra']
                ]
              },
              {
                type: 'concept',
                title: 'Độ chối và thời gian nghỉ',
                html: '<p><b>Độ chối</b> là độ lún của cọc dưới một nhát búa đóng (hoặc 1 phút làm việc của búa rung). Cọc không đạt độ chối thiết kế phải đóng bù để kiểm tra sau khi "nghỉ" không ít hơn <b>3 ngày</b> khi đóng qua đất cát, <b>6 ngày</b> khi đóng qua đất sét.</p>'
              },
              {
                type: 'formula',
                title: 'Độ chối thiết kế',
                tex: 'e = \\frac{nFE}{\\dfrac{kP}{m}\\left(\\dfrac{kP}{m} + nF\\right)}\\cdot\\frac{M + \\varepsilon^2 (q + q_1)}{M + q + q_1}',
                symbols: [
                  ['e', 'Độ chối thiết kế của cọc', 'm'],
                  ['m', 'Hệ số, lấy bằng 1', '–'],
                  ['n', 'Hệ số theo vật liệu cọc: 150 T/m² cọc BTCT có mũ đệm; 100 cọc gỗ không mũ đệm; 80 cọc gỗ có mũ đệm; 500 cọc thép không mũ đệm', 'T/m²'],
                  ['F', 'Diện tích tiết diện ngang cọc', 'm²'],
                  ['E', 'Năng lượng tính toán 1 nhát búa', 'T.cm'],
                  ['M', 'Trọng lượng chày của búa', 'T'],
                  ['q, q_1', 'Trọng lượng cọc; trọng lượng mũ và đệm cọc', 'T'],
                  ['P', 'Khả năng chịu tải cọc theo thiết kế', 'T'],
                  ['k', 'Hệ số an toàn = 1,4', '–']
                ],
                html: 'Chiều cao rơi búa H: búa treo lấy độ rơi thực tế của chày; búa đơn động lấy đoạn đường đi của chày; búa song động và diezen H = E/Q. Slide không định nghĩa ε (hệ số phục hồi va chạm), bài tập cho sẵn ε². Đơn vị độ chối cùng đơn vị chiều dài dùng trong E (E tính bằng T.cm thì e ra cm).'
              },
              {
                type: 'note',
                html: 'Giáo trình (công thức 8-4) và file giải đề dùng dạng có m = 0,5 – 0,7 và thừa số (Q + 0,2q)/(Q + q), tức ε² = 0,2. Theo quy tắc đã chốt (giáo trình khác slide, không có TCVN thì theo slide), web dùng công thức slide với m = 1, k = 1,4.'
              }
            ]
          }
        ]
      },
      {
        id: 'c6.4',
        title: '6.4. Đóng ván cừ và sự cố khi đóng cọc',
        sections: [
          {
            id: 'c6.4.1',
            title: 'Đóng ván cừ gỗ và cừ thép',
            source: 'Slide Ch6 tr.29–31',
            blocks: [
              {
                type: 'process',
                title: 'Đóng ván cừ gỗ',
                steps: [
                  { title: 'Định vị', text: 'Định vị hàng cừ bằng máy trắc đạc.' },
                  { title: 'Khung định vị', text: 'Dựng khung định vị (loại 1 hoặc 2 cọc trụ) theo vị trí đã xác định.' },
                  { title: 'Ghép ván', text: 'Ván cừ ghép lồng giữa hai thanh nẹp song song; đầu dưới cắt vát chéo về phía mộng lồi; đầu trên dùng con nêm.' },
                  { title: 'Đóng', text: 'Đóng tuần tự; có thể ghép 10 – 12 tấm rồi đóng, 2 – 3 lần đóng để đến độ sâu thiết kế.' },
                  { title: 'Chống xòe', text: 'Hiện tượng xòe nan quạt: buộc cáp đầu cừ.' }
                ]
              },
              {
                type: 'process',
                title: 'Đóng cừ thép',
                steps: [
                  { title: 'Kiểm tra mép cừ', text: 'Ghép một đoạn cừ khoảng 2 m, ghép tiếp một tấm và kéo trượt 2 m xem có thông suốt không.' },
                  { title: 'Đánh dấu', text: 'Dùng sơn đánh dấu vị trí các tấm cừ.' },
                  { title: 'Định vị', text: 'Định vị hàng cừ bằng máy trắc đạc.' },
                  { title: 'Ghép và đóng', text: 'Ghép trước khoảng 10 – 12 tấm cừ giữa hai thanh nẹp định vị rồi đóng xuống dần.' }
                ]
              }
            ]
          },
          {
            id: 'c6.4.2',
            title: 'Sự cố khi đóng cọc',
            source: 'Slide Ch6 tr.32–33',
            blocks: [
              {
                type: 'table',
                title: 'Sự cố và cách xử lý',
                head: ['Sự cố', 'Cách xử lý'],
                rows: [
                  ['Cọc gặp vật cản', 'Dừng đóng (đóng tiếp sẽ phá hại cọc); nhổ cọc lên, phá vật cản bằng cách đóng mạnh một cọc thép hay nổ mìn; phá xong thì đóng tiếp'],
                  ['Chối giả', 'Tạm ngừng đóng ít ngày để độ chặt đất quanh cọc giảm dần rồi mới đóng tiếp'],
                  ['Cọc đóng trước bị trương nổi khi đóng cọc sau', 'Dùng búa hơi song động có tần số lớn'],
                  ['Cọc lệch khỏi vị trí thiết kế', 'Cọc gỗ đóng chưa sâu: dùng đòn bẩy hay tời uốn, néo về vị trí. Cọc BTCT, cọc thép, cọc gỗ lớn đã đóng quá sâu: nhổ lên rồi đóng lại cẩn thận'],
                  ['Nứt đầu cọc khi đóng', 'Chọn búa phù hợp; thay đổi chiều cao rơi búa; thay vật đệm đầu cọc mới']
                ]
              },
              {
                type: 'exam',
                html: 'Hay hỏi: cọc chống đóng đến <b>cao trình thiết kế</b>; cọc ma sát đóng đến <b>độ chối thiết kế</b>; thời gian nghỉ <b>3 ngày (cát) / 6 ngày (sét)</b>; chối giả thì <b>tạm ngừng ít ngày</b>.'
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c6-f1', front: 'Yêu cầu cọc tre: tuổi tre, chiều dài, đường kính?', back: 'Tre già > 2 năm tuổi, tươi, thẳng; dài 2 – 3 m; đường kính ≥ 60 mm.', source: 'Slide Ch6 tr.2' },
      { id: 'c6-f2', front: 'Cọc gỗ: đường kính, độ võng cho phép, làm dài hơn thiết kế bao nhiêu?', back: 'Ø20 – 30 cm; võng ≤ 1% chiều dài và ≤ 12 cm; dài hơn khoảng 0,5 m.', source: 'Slide Ch6 tr.5' },
      { id: 'c6-f3', front: 'Ván cừ gỗ: chiều dày tối thiểu và bề rộng?', back: 'Dày tối thiểu 70 mm; rộng 100 – 150 mm; dài hơn thiết kế 0,3 – 0,5 m.', source: 'Slide Ch6 tr.6' },
      { id: 'c6-f4', front: 'Ván cừ thép: chiều dày, chiều dài, các loại?', back: 'Dày 8 – 16 mm; dài 12 – 25 m; cừ phẳng, cừ khum, cừ Larssen.', source: 'Slide Ch6 tr.7' },
      { id: 'c6-f5', front: 'Cọc BTCT chịu tải bao nhiêu? Tiết diện?', back: '10 – 60 tấn; vuông 150×150 đến 400×400 mm hoặc tròn D300, D350.', source: 'Slide Ch6 tr.9' },
      { id: 'c6-f6', front: 'Búa treo: trọng lượng, chiều cao nâng, số nhát/phút?', back: '500 – 2000 kg; 2,5 – 4 m; 4 – 10 nhát/phút.', source: 'Slide Ch6 tr.13' },
      { id: 'c6-f7', front: 'Búa hơi đơn động: trọng lượng chày, chiều cao nâng, số nhát/phút?', back: '1 – 6 tấn; 0,9 – 1,5 m; 25 – 30 nhát/phút.', source: 'Slide Ch6 tr.14' },
      { id: 'c6-f8', front: 'Búa hơi song động: số nhát/phút và trọng lượng hữu ích?', back: '200 – 300 nhát/phút; trọng lượng hữu ích chỉ 20 – 30% trọng lượng búa.', source: 'Slide Ch6 tr.15' },
      { id: 'c6-f9', front: 'Búa diezen: chiều cao rơi, trọng lượng, số nhát/phút?', back: '0,6 – 1,8 m; 600 – 1200 kg; 45 – 100 nhát/phút.', source: 'Slide Ch6 tr.16' },
      { id: 'c6-f10', front: 'Điều kiện chọn búa theo năng lượng xung kích?', back: '$E = Qv^2/2g \\ge 25P$ (E: kGm, P: tấn).', source: 'Slide Ch6 tr.19' },
      { id: 'c6-f11', front: 'Hệ số thích dụng K của búa?', back: '$K = (M + q + q_1)/E$; cọc BTCT: song động/diezen ống 6, đơn động/diezen cột 5, búa treo 3.', source: 'Slide Ch6 tr.20' },
      { id: 'c6-f12', front: 'Trọng lượng búa hiệu quả so với trọng lượng cọc?', back: '$Q_{\\text{búa}} = 1{,}5 – 2\\,q_{\\text{cọc}}$.', source: 'Slide Ch6 tr.20' },
      { id: 'c6-f13', front: 'Thời gian nghỉ trước khi đóng bù kiểm tra độ chối?', back: 'Không nhỏ hơn 3 ngày (đất cát), 6 ngày (đất sét).', source: 'Slide Ch6 tr.27' },
      { id: 'c6-f14', front: 'Hệ số n trong công thức độ chối?', back: '150 T/m² BTCT có mũ đệm; 100 gỗ không mũ đệm; 80 gỗ có mũ đệm; 500 thép không mũ đệm.', source: 'Slide Ch6 tr.28' },
      { id: 'c6-f15', front: 'Sơ đồ đóng ruộng cọc đóng theo thứ tự nào?', back: 'Đóng từ giữa ra (móng bè, gia cố nền).', source: 'Slide Ch6 tr.26' },
      { id: 'c6-f16', front: 'Xử lý cọc đóng trước bị trương nổi khi đóng cọc sau?', back: 'Dùng búa hơi song động có tần số lớn.', source: 'Slide Ch6 tr.32' }
    ]
  },
/* ===================================================================
     CHƯƠNG 7. THI CÔNG CỌC ÉP, CỌC NHỒI VÀ GIA CỐ NỀN
     Nguồn: Giáo trình Kỹ thuật thi công tập 1, mục 8.2 – 8.7 (tr.107 – 125)
     (môn học không có slide cho phần này)
     =================================================================== */
  {
    id: 'c7',
    number: 7,
    title: 'Thi công cọc ép, cọc nhồi và gia cố nền',
    source: 'Giáo trình KTTC tập 1, mục 8.2 – 8.7 (tr.107 – 125)',
    summary: 'Ép cọc (cọc thử, ép trước/ép sau, thiết bị, kỹ thuật ép, điều kiện dừng ép); cọc khoan nhồi bằng phương pháp khoan dung dịch (ống vách, khoan, bentonite, xử lý cặn lắng, lồng thép, đổ bê tông, rút ống vách); cọc Barrette; nền cọc cát; cột xi măng đất; hạ và nhổ cừ.',
    lessons: [
      {
        id: 'c7.1',
        title: '7.1. Thi công ép cọc',
        sections: [
          {
            id: 'c7.1.1',
            title: 'Khái niệm, cọc thử và các giải pháp ép cọc',
            source: 'Giáo trình mục 8.2.1 – 8.2.3, tr.107',
            blocks: [
              {
                type: 'concept',
                title: 'Khái niệm về cọc ép',
                html: '<ul><li>Cọc ép xâm nhập vào nước ta từ khoảng năm 1981. Thời gian đầu dùng để gia cố, tu sửa công trình cũ bị lún nứt; tiết diện 14×14, 16×16, 18×18 và 20×20 cm, mỗi đoạn dài 70 cm.</li><li>Từ năm 1986: ép được các đoạn cọc dài 7 – 8 m, tiết diện đến 35×35 cm, sức chịu tải tính toán đến 80 tấn.</li><li>Cọc được hạ vào đất từng đoạn bằng kích thủy lực có đồng hồ đo áp lực, khống chế được tốc độ xuyên và áp lực ép theo từng khoảng độ sâu.</li><li>Rất phù hợp khi sửa chữa công trình cũ, xây công trình mới có bước cột ≈ 4 m, số tầng &lt; 10, trên nền đất yếu và nằm lân cận công trình cũ.</li></ul>'
              },
              {
                type: 'concept',
                title: 'Cọc thử và nén tĩnh',
                html: '<p>Để xác định sức chịu tải thực của cọc phải ép cọc thử và nén tĩnh trước khi ép đại trà. Số lượng cọc ép thử lấy bằng <b>0,5% – 1% tổng số cọc</b> và <b>không nhỏ hơn 3 cọc</b> cho một công trình. Vị trí cọc thử do thiết kế quy định; kết quả nén tĩnh dùng để điều chỉnh thiết kế móng.</p>'
              },
              {
                type: 'compare',
                title: 'So sánh ép trước và ép sau',
                head: ['Tiêu chí', 'Ép trước', 'Ép sau'],
                rows: [
                  ['Trình tự', 'Ép cọc xong mới thi công đài móng', 'Thi công đài móng và vài tầng nhà xong mới ép cọc qua các lỗ chờ hình côn trong móng'],
                  ['Đối trọng', 'Đối trọng riêng của máy ép', 'Phần công trình đã xây dựng'],
                  ['Chiều dài đoạn cọc', 'Theo thiết kế (đến 7 – 8 m)', '2 – 2,5 m'],
                  ['Ghi chú', 'Đầu cọc nằm sâu trong đất thì dùng đoạn cọc dẫn để ép xuống độ sâu thiết kế (ép âm)', 'Ép xong thi công mối nối cọc với đài, nhồi BT có phụ gia trương nở chèn đầy mối nối; BT đạt cường độ thì xây tiếp']
                ]
              }
            ]
          },
          {
            id: 'c7.1.2',
            title: 'Thiết bị ép cọc và chuẩn bị',
            source: 'Giáo trình mục 8.2.4 – 8.2.5, tr.107 – 108',
            blocks: [
              {
                type: 'concept',
                title: 'Chỉ tiêu kỹ thuật cần biết của thiết bị ép',
                html: '<ul><li>Lý lịch máy, có cơ quan kiểm định các đặc trưng kỹ thuật.</li><li>Lưu lượng dầu của máy bơm (l/ph); áp lực bơm dầu lớn nhất (kG/cm²).</li><li>Hành trình pittông của kích (cm); diện tích đáy pittông của kích (cm²).</li><li>Phiếu kiểm định chất lượng đồng hồ đo áp lực dầu và van chịu áp (do cơ quan có thẩm quyền cấp).</li></ul>'
              },
              {
                type: 'formula',
                title: 'Yêu cầu lực nén của thiết bị',
                tex: 'P_{\\text{máy}} \\ge 1{,}4\\,P_{ép\\,max}',
                symbols: [
                  ['P_{\\text{máy}}', 'Lực nén (danh định) lớn nhất của thiết bị', 'T'],
                  ['P_{ép\\,max}', 'Lực nén lớn nhất yêu cầu theo quy định của thiết kế', 'T']
                ],
                html: 'Mục 8.2.5 còn ghi: máy ép được chọn có sức ép bằng <b>2 – 2,5 lần sức chịu tải thiết kế</b> của cọc; cọc ép phải đảm bảo TCXD 189:1996 và TCXD 190:1996.'
              },
              {
                type: 'concept',
                title: 'Yêu cầu khác với thiết bị ép',
                html: '<ul><li>Lực nén của kích tác dụng dọc trục cọc khi ép đỉnh, hoặc tác dụng đều trên mặt bên cọc khi ép ôm; không gây lực ngang lên cọc.</li><li>Chuyển động của pittông kích đều và khống chế được tốc độ ép.</li><li>Đồng hồ đo áp lực tương xứng với khoảng lực đo.</li><li>Đảm bảo điều kiện vận hành an toàn lao động.</li></ul>'
              },
              {
                type: 'process',
                title: 'Chuẩn bị trước khi ép cọc',
                steps: [
                  { title: 'Nghiên cứu địa chất', text: 'Nghiên cứu kỹ điều kiện địa chất công trình, hình dung sự phát triển của lực ép theo chiều sâu.' },
                  { title: 'Nghiên cứu thiết kế', text: 'Nghiên cứu thiết kế công trình và các quy định của thiết kế về công tác ép cọc.' },
                  { title: 'Tập kết cọc', text: 'Tập kết cọc đủ tiêu chuẩn chất lượng, có kế hoạch mua (hoặc đúc) cọc theo tiến độ.' },
                  { title: 'Định vị', text: 'Định vị đài cọc và tim cọc chính xác. Nếu ép sau thì thời điểm ép theo quy định của thiết kế.' }
                ]
              }
            ]
          },
          {
            id: 'c7.1.3',
            title: 'Kỹ thuật ép cọc, điều kiện dừng ép, ghi lực ép',
            source: 'Giáo trình mục 8.2.6 – 8.2.7, tr.108 – 109',
            blocks: [
              {
                type: 'process',
                title: 'Trình tự ép một cọc nhiều đoạn',
                steps: [
                  { title: 'Lắp đặt, chỉnh máy', text: 'Vận chuyển, lắp đặt thiết bị an toàn. Chỉnh máy để trục khung máy, trục kích và trục cọc thẳng đứng, nằm trong một mặt phẳng vuông góc với mặt phẳng chuẩn nằm ngang. Độ nghiêng của bệ máy ≤ 0,5%. Chạy thử máy kiểm tra ổn định.' },
                  { title: 'Ép đoạn mũi', text: 'Những giây đầu tốc độ xuyên ≤ 1 cm/s. Phát hiện cọc nghiêng phải dừng lại chỉnh ngay.' },
                  { title: 'Dừng để nối', text: 'Khi đoạn mũi cách mặt đất chừng 50 cm thì dừng lại để nối cọc.' },
                  { title: 'Lắp đoạn thứ 2', text: 'Chỉnh trùng trục kích và trục cọc; độ nghiêng đoạn 2 ≤ 1%. Gia tải tạo áp lực ở mặt tiếp xúc khoảng 3 – 4 kG/cm² rồi mới hàn nối theo thiết kế.' },
                  { title: 'Ép tiếp', text: 'Thời điểm đầu ép đoạn 2: tốc độ xuyên ≤ 1 cm/s; khi cọc chuyển động đều thì tốc độ xuyên ≤ 2 cm/s.' },
                  { title: 'Kết thúc', text: 'Dừng ép khi thỏa mãn đồng thời ba điều kiện ép xong.' }
                ]
              },
              {
                type: 'concept',
                title: 'Cọc được công nhận là ép xong khi thỏa mãn 3 yêu cầu',
                html: '<ol><li>Đạt chiều sâu xấp xỉ chiều sâu thiết kế quy định.</li><li>Lực ép cọc bằng <b>1,5 – 2 lần sức chịu tải cho phép</b> của cọc theo yêu cầu thiết kế.</li><li>Cọc ngàm vào lớp đất tốt chịu lực một đoạn ít nhất bằng <b>3 – 5 lần đường kính cọc</b> (kể từ lúc áp lực kích tăng đáng kể).</li></ol><p>Nếu dùng thiết bị ép ôm thì bê tông cọc phải có mác từ 250 trở lên.</p>'
              },
              {
                type: 'concept',
                title: 'Ghi lực ép theo chiều sâu (TCXD 190:1996)',
                html: '<ul><li>Ghi chỉ số nén đầu tiên khi cọc cắm sâu vào đất 30 – 50 cm.</li><li>Sau đó cứ xuống được 1 m ghi lực ép một lần, và ghi khi lực ép thay đổi đột ngột.</li><li>Giai đoạn cuối: khi lực ép đạt 0,8 giá trị ép giới hạn tối thiểu thì ghi ngay; từ đó ghi lực ép với từng đoạn xuyên 20 cm cho đến khi xong.</li></ul>'
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp',
                items: [
                  'Nhầm 1,4 lần (lực máy so với P_ép max) với 1,5 – 2 lần (lực ép dừng so với sức chịu tải cho phép).',
                  'Nhầm tốc độ xuyên: 1 cm/s ở những giây đầu mỗi đoạn, 2 cm/s khi cọc chuyển động đều.',
                  'Nhầm độ nghiêng: bệ máy ≤ 0,5%, đoạn cọc thứ 2 ≤ 1%.',
                  'Quên điều kiện cọc thử tối thiểu 3 cọc khi 0,5 – 1% tổng số cọc nhỏ hơn 3.'
                ]
              },
              {
                type: 'exam',
                html: 'Hay hỏi: cọc thử <b>0,5 – 1%, ≥ 3 cọc</b>; máy <b>≥ 1,4 P_ép max</b>; dừng nối khi còn <b>50 cm</b>; gia tải <b>3 – 4 kG/cm²</b> rồi hàn; điều kiện ép xong <b>chiều sâu + lực ép 1,5 – 2 lần + ngàm 3 – 5d</b>.'
              }
            ]
          }
        ]
      },
      {
        id: 'c7.2',
        title: '7.2. Cọc khoan nhồi (phương pháp khoan dung dịch)',
        sections: [
          {
            id: 'c7.2.1',
            title: 'Phương pháp thi công và công tác chuẩn bị',
            source: 'Giáo trình mục 8.3 – 8.3.1, tr.109 – 110',
            blocks: [
              {
                type: 'concept',
                title: 'Các phương pháp thi công cọc nhồi',
                html: '<p>Trên thế giới có nhiều phương pháp: ống vách tạm đổ BT khô, Western (Mỹ), Ruxf, dùng khí nén, HW, tuần hoàn ngược, khoan guồng xoắn, khoan dung dịch… Ở Việt Nam đã áp dụng: tuần hoàn ngược, ống vách tạm đổ BT khô, khoan guồng xoắn và khoan dung dịch.</p><p>Phương pháp <b>khoan dung dịch</b> được dùng rộng rãi nhất vì thi công được đến độ sâu lớn (khoảng 70 m), thiết bị không quá phức tạp, năng suất cao, chất lượng đảm bảo.</p>'
              },
              {
                type: 'concept',
                title: 'Công tác chuẩn bị',
                html: '<ul><li>Điều tra khả năng vận chuyển, mặt bằng thi công và xung quanh; đủ diện tích lắp dựng thiết bị; gia cố mặt đường và nền đất.</li><li>Chuẩn bị dung dịch bentonite và máy móc, thiết bị.</li><li>Giảm tiếng ồn: giảm từ động cơ nổ (hướng phát, chụp hút âm); điện khí hóa nguồn động lực; xây tường bao quanh hiện trường.</li><li>Xác nhận chủng loại, vị trí vật kiến trúc ngầm; định vị tâm cọc hết sức cẩn thận, lập lưới khống chế, rào chắn bảo vệ mốc.</li><li>Xác định thứ tự thi công sao cho <b>khoảng cách 2 cọc thi công liên tiếp lớn hơn 3 lần đường kính cọc</b>.</li></ul>'
              }
            ]
          },
          {
            id: 'c7.2.2',
            title: 'Hạ ống vách, ống bao, khoan tạo lỗ, dung dịch bentonite',
            source: 'Giáo trình mục 8.3.2, tr.110 – 112',
            blocks: [
              {
                type: 'concept',
                title: 'Ống vách (ống chống)',
                html: '<p>Ống thép có đường kính lớn hơn gầu khoan khoảng <b>10 cm</b>, dài khoảng <b>6 m</b>, đặt ở phần trên miệng hố khoan và nhô lên khỏi mặt đất độ <b>0,6 m</b>.</p><p>Nhiệm vụ: định vị cọc và dẫn hướng máy khoan; giữ ổn định bề mặt và chống sập phần trên hố khoan; bảo vệ để đất đá, thiết bị không rơi xuống hố; làm chỗ tựa lắp sàn đỡ tạm, buộc nối và lắp dựng cốt thép, lắp tháo ống đổ BT. Đổ BT xong thì rút lên thu hồi.</p>'
              },
              {
                type: 'compare',
                title: 'Các phương pháp hạ ống vách',
                head: ['Phương pháp', 'Đặc điểm'],
                rows: [
                  ['Rung', 'Búa rung thông thường; đạt sâu khoảng 6 m mất khoảng 10 phút, rung ảnh hưởng khu vực lân cận. Đào sẵn hố sâu khoảng 2 m bóc lớp cứng thì thời gian rung giảm còn 2 – 3 phút'],
                  ['Ép', 'Máy ép thủy lực; ít rung động nhưng thiết bị cồng kềnh, thi công phức tạp, năng suất thấp'],
                  ['Dùng chính máy khoan', 'Phổ biến hiện nay: lắp thêm đai sắt vào gầu để mở rộng hố, khoan hết độ sâu ống vách rồi dùng cần cẩu/máy đào hạ ống, gõ nhẹ chỉnh thẳng đứng, chèn chặt bằng đất sét và nêm']
                ]
              },
              {
                type: 'concept',
                title: 'Ống bao',
                html: '<p>Đoạn ống thép đường kính bằng <b>1,7 lần</b> đường kính ống vách, cao <b>1 m</b>, hạ đồng tâm với ống vách, cắm vào đất <b>30 – 40 cm</b>. Tác dụng: không cho dung dịch khoan tràn ra mặt bằng. Trên thân có 1 lỗ đường kính 10 cm để lắp ống thu hồi bentonite.</p>'
              },
              {
                type: 'concept',
                title: 'Khoan tạo lỗ',
                html: '<ul><li>Thực hiện sau khi đặt xong ống vách tạm. Đầu khoan là guồng xoắn (đất sét) hoặc thùng (đất cát); cần khoan dạng ống lồng truyền chuyển động xoay.</li><li>Tốc độ quay cần <b>20 – 30 vòng/phút</b>; công suất khoan <b>8 – 15 m³/giờ</b> với cọc đường kính 1000 – 1200 mm.</li><li>Gầu đầy được kéo lên từ từ với tốc độ khoảng <b>0,3 – 0,5 m/s</b> để không gây hiệu ứng piston làm sập thành hố.</li><li>Gặp dị vật dùng mũi khoan phá, mũi khoan cắt, gầu ngoạm, búa máy…</li><li>Kiểm tra độ thẳng đứng qua cần khoan; độ nghiêng cho phép của cọc <b>không quá 1%</b>. Đo chiều sâu bằng quả dọi đáy bằng đường kính khoảng 5 cm.</li></ul>'
              },
              {
                type: 'table',
                title: 'Thông số kỹ thuật chủ yếu của dung dịch bentonite',
                head: ['Chỉ tiêu', 'Giá trị'],
                rows: [
                  ['Hàm lượng cát', '< 6%'],
                  ['Dung trọng', '1,05 – 1,15'],
                  ['Độ nhớt', '18 – 45 s'],
                  ['Độ pH', '7 – 9'],
                  ['Liều lượng trộn', '30 – 50 kg bentonite/m³'],
                  ['Cao trình dung dịch', 'Cao hơn mực nước ngầm lân cận ít nhất 1,2 – 1,5 m']
                ]
              },
              {
                type: 'concept',
                title: 'Hai tác dụng chính của dung dịch bentonite',
                html: '<ol><li>Giữ cho thành hố không bị sập nhờ dung dịch chui vào khe kẽ, quyện với cát tạo màng đàn hồi bọc quanh thành hố, giữ cát và vụn không rơi, ngăn nước thấm qua vách.</li><li>Tạo môi trường nặng gây áp lực trong hố lớn hơn áp lực nước ngầm bên ngoài, nâng mùn khoan nổi lên để trào ra hoặc hút khỏi hố khoan.</li></ol>'
              }
            ]
          },
          {
            id: 'c7.2.3',
            title: 'Xử lý cặn lắng và hạ lồng thép',
            source: 'Giáo trình mục 8.3.3 – 8.3.4, tr.112 – 114',
            blocks: [
              {
                type: 'compare',
                title: 'Hai loại cặn lắng và cách xử lý',
                head: ['Tiêu chí', 'Cặn lắng hạt thô', 'Cặn lắng hạt mịn'],
                rows: [
                  ['Nguồn gốc', 'Đất cát rơi vãi khi ngừng khoan, lắng xuống đáy; hạt to, khó moi lên', 'Hạt rất nhỏ lơ lửng trong bentonite, sau khi khoan xong một thời gian mới lắng dần xuống đáy'],
                  ['Bước xử lý', 'Bước 1: với khoan gầu, khi đạt độ sâu chờ 30 phút rồi hạ gầu xoay vét bùn đất đến khi hết cặn', 'Bước 2: sau khi hạ cốt thép, thường dùng phương pháp thổi rửa đáy hố khoan']
                ]
              },
              {
                type: 'concept',
                title: 'Phương pháp thổi rửa đáy hố khoan',
                html: '<ul><li>Dùng ngay ống đổ bê tông làm ống xử lý cặn lắng; lắp đầu thổi rửa lên đầu trên ống đổ. Đầu thổi rửa có 2 cửa: một nối ống thu hồi bentonite và bùn về thiết bị lọc, một thả ống dẫn khí dài khoảng 80% chiều dài cọc.</li><li>Khí nén thổi liên tục, tạo vùng dung trọng nhỏ, chênh áp đẩy mùn khoan lên. Suốt quá trình phải cấp bù bentonite để giữ cao trình và áp lực lên thành hố.</li><li>Thời gian thổi rửa thường <b>20 – 30 phút</b>. Ngừng cấp khí, thả dây đo: lớp bùn lắng <b>≤ 10 cm</b> thì kiểm tra dung dịch lấy ở đáy hố.</li><li>Lòng hố khoan coi là sạch khi dung dịch ở đáy: tỷ trọng γ = <b>1,04 – 1,20 g/cm³</b>; độ nhớt η = <b>20 – 30 s</b>; độ pH = <b>9 – 12</b>.</li></ul>'
              },
              {
                type: 'concept',
                title: 'Hạ lồng thép',
                html: '<ul><li>Cốt thép thiết kế suốt chiều dài cọc hoặc một phần, tùy sự làm việc của cọc; buộc sẵn từng lồng dài bằng cây thép.</li><li>Kiểm tra đáy hố: lớp bùn cát lắng dưới đáy không quá <b>10 cm</b> thì mới lắp cốt thép.</li><li>Có thể hàn điện cố định cốt đai, cốt dựng và cốt chủ (chú ý chất lượng, tiết diện thép). Thép chịu lực cường độ cao thì <b>không được hàn</b>, phải buộc bằng dây thép mềm Ø2 mm hoặc kẹp chữ U có bắt ốc.</li><li>Hạ từng lồng bằng cần trục, cố định tạm nhờ hai ống thép gác qua ống vách ở dưới đai tăng cường cách đầu trên lồng khoảng <b>1,5 m</b>; nối lồng tiếp và hạ đến khi kết thúc. Giữ lồng thẳng đứng, tránh va chạm làm sập thành hố.</li><li>Con kê định vị (bê tông, chất dẻo hoặc tai thép tròn) cách nhau <b>3 – 6 m</b> theo chiều dài, <b>4 – 6 cái</b> mỗi mặt cắt.</li><li>Hàn 3 đoạn thép góc tạo tam giác đều trên miệng ống vách giữ lồng không bị đẩy lên khi đổ BT; buộc các ống thép kiểm tra chất lượng cọc vào lồng.</li></ul>'
              }
            ]
          },
          {
            id: 'c7.2.4',
            title: 'Lắp ống đổ, đổ bê tông và rút ống vách',
            source: 'Giáo trình mục 8.3.5 – 8.3.6, tr.114 – 116',
            blocks: [
              {
                type: 'concept',
                title: 'Ống đổ bê tông',
                html: '<ul><li>Ống thép dày khoảng 3 mm, đường kính 25 – 30 cm, chế tạo thành từng đoạn với modul 0,5; 1,0; 1,5; 2,0; 2,5; 3,0; 5,0 và 6,0 m.</li><li>Lắp dần từng đoạn từ dưới lên, dùng giá đỡ có hai nửa vành khuyên bản lề đặt trên miệng ống vách.</li><li>Đáy ống đặt cách đáy hố khoan <b>20 cm</b> để tránh tắc ống.</li><li>Có thể lắp ngay sau khi hạ lồng thép (dùng để thổi rửa) hoặc lắp sau khi đã xử lý cặn lắng.</li></ul>'
              },
              {
                type: 'concept',
                title: 'Đổ bê tông theo phương pháp rút ống',
                html: '<ul><li>Đổ ngay sau khi thổi rửa và đặt lồng thép, vì để lâu bùn cát lại lắng.</li><li>Bê tông độ sụt <b>18 ± 1 cm</b>; lượng xi măng tối thiểu <b>350 kg/m³</b>.</li><li>Nút hãm tạo khối BT liên tục trong ống, không bị rửa trôi; 2 loại: <b>loại đậy đáy</b> (ống có nắp đậy dưới đáy, không có nước trong ống, nắp rơi ở đáy hố) và <b>loại van trượt</b> (nút hãm đặt vào đáy phễu: bóng cao su mỏng bơm khí, bùi nhùi trộn vữa xi măng).</li><li>Đổ liên tục; tốc độ thích hợp khoảng <b>0,6 m³/phút</b> (đổ quá nhanh dễ tạo ma sát lớn làm lở đất).</li><li>Thời gian đổ một cọc nên khống chế trong <b>4 giờ</b>; khoảng <b>1,5 giờ</b> từ khi bắt đầu trộn bê tông phải được đổ hết.</li><li>Rút dần ống đổ sao cho ống luôn ngập trong vữa BT từ <b>2 – 3 m</b>.</li><li>Phần BT đầu cọc tiếp xúc với dung dịch chất lượng kém, nên đổ vượt cao độ thiết kế khoảng <b>1,2 m</b> và phá bỏ khi đào đất móng. Thời điểm ngừng đổ do nhà thầu đề xuất, giám sát chấp thuận.</li></ul>'
              },
              {
                type: 'concept',
                title: 'Rút ống vách',
                html: '<p>Tháo dỡ giá đỡ, sàn công tác, treo cốt thép. Kéo ống vách từ từ bằng cần cẩu, kéo thẳng đứng để tránh xê dịch tim đầu cọc; có thể gắn thiết bị rung. Sau đó lấp cát nếu đầu cọc nằm sâu, lấp hố thu bentonite, rào chắn bảo vệ cọc. Hố khoan sát công trình cũ hoặc có dòng nước chảy qua thì để ống vách lại trong đất.</p>'
              },
              {
                type: 'formula',
                title: 'Thể tích và thời gian đổ bê tông một cọc (vận dụng)',
                tex: 'V = \\frac{\\pi D^2}{4}(L + 1{,}2),\\qquad t = \\frac{V}{0{,}6}\\ (\\text{phút}) \\le 240',
                symbols: [
                  ['D', 'Đường kính cọc', 'm'],
                  ['L', 'Chiều dài cọc từ mũi đến cao độ thiết kế đầu cọc', 'm'],
                  ['1{,}2', 'Đoạn đổ vượt phá bỏ sau', 'm'],
                  ['0{,}6', 'Tốc độ đổ thích hợp', 'm³/phút']
                ],
                html: 'Giáo trình không cho công thức riêng; đây là phép tính thể tích hình trụ với số liệu kinh nghiệm của mục 8.3.6 (chưa kể hệ số hao hụt, mở rộng thành hố).'
              },
              {
                type: 'exam',
                html: 'Hay hỏi: ống vách <b>lớn hơn gầu 10 cm, dài 6 m, nhô 0,6 m</b>; bentonite <b>γ 1,05 – 1,15; nhớt 18 – 45 s; pH 7 – 9; cát &lt; 6%</b>; sạch hố <b>γ 1,04 – 1,20; 20 – 30 s; pH 9 – 12; cặn ≤ 10 cm</b>; BT <b>sụt 18 ± 1 cm, XM ≥ 350 kg/m³, 0,6 m³/phút, ≤ 4 h, ngập ống 2 – 3 m, vượt 1,2 m</b>.'
              }
            ]
          },
          {
            id: 'c7.2.5',
            title: 'Tóm tắt quy trình cọc khoan nhồi (Hình 8.8)',
            source: 'Giáo trình Hình 8.8, tr.116 – 117',
            blocks: [
              {
                type: 'process',
                title: 'Các quá trình thi công cọc khoan nhồi',
                steps: [
                  { title: 'Hạ ống vách', text: 'Định vị tim cọc, hạ ống vách (máy ép rung hoặc máy khoan), lắp ống bao.' },
                  { title: 'Khoan tạo lỗ', text: 'Khoan trong dung dịch bentonite, giữ cao trình dung dịch, kiểm tra độ thẳng đứng.' },
                  { title: 'Nạo vét', text: 'Chờ 30 phút, vét cặn lắng hạt thô bằng gầu.' },
                  { title: 'Hạ cốt thép', text: 'Kiểm tra cặn ≤ 10 cm, hạ và nối từng lồng thép, cố định vào miệng ống vách.' },
                  { title: 'Hạ ống trime (ống đổ)', text: 'Lắp ống đổ từng đoạn, đáy ống cách đáy hố 20 cm.' },
                  { title: 'Thổi rửa', text: 'Thổi khí nén qua ống đổ 20 – 30 phút, thu hồi bentonite, kiểm tra dung dịch đáy hố.' },
                  { title: 'Đổ bê tông', text: 'Đổ liên tục qua phễu và ống đổ, ống ngập 2 – 3 m trong BT, đổ vượt khoảng 1,2 m.' },
                  { title: 'Rút ống vách', text: 'Kéo thẳng đứng ống vách, lấp hố, rào chắn bảo vệ cọc.' }
                ]
              },
              {
                type: 'compare',
                title: 'So sánh cọc đóng, cọc ép và cọc khoan nhồi',
                head: ['Tiêu chí', 'Cọc đóng', 'Cọc ép', 'Cọc khoan nhồi'],
                rows: [
                  ['Cách hạ', 'Búa đóng vào đất', 'Kích thủy lực ép từng đoạn', 'Khoan lỗ rồi đổ BT tại chỗ'],
                  ['Rung, ồn', 'Gây chấn động và tiếng ồn', 'Hợp sửa chữa công trình cũ, xây trên nền yếu lân cận công trình cũ', 'Ít chấn động, ít tiếng ồn hơn đóng cọc, nhưng vẫn ồn do nhiều máy cùng hoạt động'],
                  ['Kiểm tra sức chịu tải khi thi công', 'Độ chối', 'Lực ép theo chiều sâu (1,5 – 2 lần sức chịu tải cho phép)', 'Kiểm tra hố khoan, dung dịch, cặn lắng; ống kiểm tra trong lồng thép'],
                  ['Chiều sâu, tải trọng', 'Theo chiều dài cọc đúc sẵn', 'Đoạn 7 – 8 m, tiết diện đến 35×35 cm, tải đến 80 T', 'Khoan dung dịch sâu khoảng 70 m, đường kính lớn, chịu tải rất lớn']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c7.3',
        title: '7.3. Cọc Barrette (tường trong đất)',
        sections: [
          {
            id: 'c7.3.1',
            title: 'Quá trình thi công và yêu cầu kỹ thuật',
            source: 'Giáo trình mục 8.4, tr.117 – 120',
            blocks: [
              {
                type: 'concept',
                title: 'Khái niệm',
                html: '<p>Công nghệ tường trong đất ban đầu dùng làm màng chống thấm cho đê, đập hoặc gia cố thành hố đào sâu, sau phát triển thành móng sâu chịu tải. Thi công cọc Barrette tương tự cọc nhồi khoan dung dịch, gồm các quá trình: đào đất bằng gầu ngoạm thủy lực hay dây cáp trong dung dịch tạo hào; hạ lồng cốt thép; đổ bê tông.</p>'
              },
              {
                type: 'process',
                title: 'Trình tự thi công tường trong đất',
                steps: [
                  { title: 'Làm tường dẫn', text: 'Tường dẫn bằng thép cắm vào đất hoặc BTCT đổ tại chỗ, sâu 1 – 1,5 m.' },
                  { title: 'Đào hào', text: 'Đào từng đoạn (đốt) dài 4 – 6 m trong dung dịch; các đốt thi công không liên tục, khoảng cách các đốt bằng chiều dài một đốt.' },
                  { title: 'Hạ lồng thép', text: 'Khung cốt thép có tai định vị, thanh ngang tựa lên tường định vị, chi tiết chôn sẵn để liên kết.' },
                  { title: 'Đổ bê tông', text: 'Đổ theo phương pháp rút ống; đầu tường đặt vách chắn/ván khuôn đầu đốt tạo mối nối.' }
                ]
              },
              {
                type: 'table',
                title: 'Yêu cầu kỹ thuật tường trong đất',
                head: ['Chỉ tiêu', 'Giá trị'],
                rows: [
                  ['Chiều sâu tường dẫn', '1 – 1,5 m'],
                  ['Chiều dài một đốt tường', '4 – 6 m'],
                  ['Khoảng cách thanh cốt chủ', 'Không nhỏ hơn 170 – 200 mm (1 m tường đặt không quá 6 thanh)'],
                  ['Thép vùng chịu nén', 'Thép gai đường kính ≥ 20 mm, bước 250 – 500 mm'],
                  ['Khung thép', 'Sơ đồ cho tường cao 10 – 12 m; tường cao hơn 12 m chia khung thành các khối rồi lắp ghép'],
                  ['Mác bê tông', 'Thường không lớn hơn 300'],
                  ['Cốt liệu', 'Độ lớn tối đa 50 mm'],
                  ['Độ sụt', '18 – 20 cm'],
                  ['Thời gian đổ một khối', 'Bằng 1 – 2 lần thời gian ninh kết của xi măng (dùng phụ gia kéo dài ninh kết)']
                ]
              },
              {
                type: 'concept',
                title: 'Mối nối giữa các đốt tường',
                html: '<p>Trước đây dùng ống thép làm vách chắn đầu tường, tạo mối nối dạng nửa trụ; mối nối này không đảm bảo chống thấm. Hiện nay dùng tấm ván khuôn định hình đầu đốt có khe cài tấm chất dẻo (gioăng cao su cách nước) liên kết 2 đốt tường (Hình 8.11).</p>'
              }
            ]
          }
        ]
      },
      {
        id: 'c7.4',
        title: '7.4. Thi công nền cọc cát',
        sections: [
          {
            id: 'c7.4.1',
            title: 'Đặc điểm, phạm vi ứng dụng, kỹ thuật và kiểm tra',
            source: 'Giáo trình mục 8.5, tr.120 – 121',
            blocks: [
              {
                type: 'concept',
                title: 'Đặc điểm và phạm vi ứng dụng',
                html: '<ol><li>Làm nhiệm vụ như giếng cát, giúp nước lỗ rỗng thoát nhanh, quá trình cố kết tăng, độ lún chóng ổn định.</li><li>Ống thép hạ xuống làm giảm thể tích đất, cát trong lỗ tiếp tục nén chặt đất; độ rỗng giảm, nước thoát ra, cường độ nền (cọc cát và đất giữa các cọc) tăng.</li><li>Thi công đơn giản, vật liệu rẻ (cát thô, sạn sỏi), giá thành thấp hơn móng cọc và đệm cát. Dùng gia cố nền đất yếu có chiều dày lớn (≥ 3 m).</li></ol><p><b>Không nên dùng</b> khi: đất quá nhão yếu, lưới cọc cát không lên chặt được (hệ số rỗng nén chặt e_nc &gt; 1); chiều dày lớp đất yếu nhỏ hơn 2 m (dùng đệm cát tốt hơn).</p>'
              },
              {
                type: 'process',
                title: 'Kỹ thuật thi công cọc cát',
                steps: [
                  { title: 'Đào hố móng', text: 'Không đào đến cốt đáy móng mà chừa lại khoảng 1 m, khi xây móng mới vét đi vì cát ở đầu cọc thường không chặt.' },
                  { title: 'Hạ ống', text: 'Nhờ bộ phận chấn động, máy ấn ống thép (d = 40 – 50 cm), đầu ống đóng lại, xuống cốt thiết kế.' },
                  { title: 'Nhồi cát', text: 'Nhấc bộ phận chấn động ra, nhồi cát vào và đổ cao chừng 1 m.' },
                  { title: 'Rung, rút', text: 'Đặt máy chấn động rung 15 – 20 s; tháo ra, rút ống lên khoảng 0,5 m; lại rung 10 – 15 s để đầu ống mở ra và cát tụt xuống.' },
                  { title: 'Rút dần', text: 'Rút ống dần với tốc độ đều, vừa rút vừa rung cho cát được làm chặt.' }
                ]
              },
              {
                type: 'concept',
                title: 'Kiểm tra nền cọc cát sau thi công',
                html: '<ol><li>Khoan lấy mẫu đất ở giữa các cọc cát xác định γ_nc, e_nc và c, φ sau khi nén chặt; từ đó tính cường độ nền đã gia cố.</li><li>Xuyên tiêu chuẩn kiểm tra độ chặt của cát trong cọc và đất giữa các cọc: sức chống xuyên tĩnh p_t &gt; 10000 kPa và xuyên động p_d &gt; 8000 kPa thì nền cọc cát có độ chặt I_D = 0,70 – 0,80.</li><li>Thử bàn nén tĩnh trên mặt nền cọc cát; diện tích bàn nén ≥ 4 m² để chùm được ít nhất 3 cọc cát và đất nén chặt giữa chúng.</li></ol><p>Thi công tốt, đúng kỹ thuật thì cường độ nền có thể tăng gấp <b>2 – 2,5 lần</b>.</p>'
              }
            ]
          }
        ]
      },
      {
        id: 'c7.5',
        title: '7.5. Thi công cột xi măng đất',
        sections: [
          {
            id: 'c7.5.1',
            title: 'Phương pháp phun khô và phun ướt',
            source: 'Giáo trình mục 8.6, tr.121 – 123',
            blocks: [
              {
                type: 'concept',
                title: 'Phương pháp phun khô',
                html: '<p>Cột gia cố tạo bởi hỗn hợp đất tại chỗ và chất gia cố (xi măng). Mũi trộn đưa xuống bằng khoan xoay; tới chiều sâu thiết kế, mũi trộn quay ngược trở lại và rút dần lên, trộn đất với chất gia cố đưa vào bằng khí nén ở đầu mũi trộn.</p>'
              },
              {
                type: 'process',
                title: 'Các bước thi công cột đất – xi măng',
                steps: [
                  { title: 'Làm sạch mặt bằng', text: 'Tạo mặt bằng phẳng, loại bỏ rễ cây lớn, lớp đá rải. Cường độ đất nền tối thiểu 0,3 – 0,35 kg/cm² để máy di chuyển được.' },
                  { title: 'Lưới định vị cột', text: 'Bố trí cột và lưới định vị trên toàn công trình; chiều dài cột có thể khác nhau nên định vị phải chính xác.' },
                  { title: 'Thi công cột thử', text: 'Kiểm tra giá trị thiết kế từ thí nghiệm trong phòng, điều chỉnh hàm lượng chất gia cố; cột thử bị phá hủy nên bố trí ngoài phạm vi gia cố.' },
                  { title: 'Thi công đại trà (theo Hercules)', text: 'Định vị điểm khoan, nạp chất gia cố, liên kết đường ống và cáp, nạp số liệu vào máy tính; đưa máy vào vị trí, hạ mũi đến độ sâu thiết kế; chế độ tự động: quay ngược, rút lên, trộn với chất gia cố; máy tự dừng ở cao độ đầu cột.' }
                ]
              },
              {
                type: 'table',
                title: 'Thông số thi công cột (phun khô)',
                head: ['Thông số', 'Giá trị'],
                rows: [
                  ['Tốc độ quay', '100 – 230 vòng/phút'],
                  ['Tốc độ rút cần', '10 – 25 mm/vòng'],
                  ['Khối lượng chất gia cố', '50 – 250 kg/m³'],
                  ['Chiều dài cột lớn nhất', '21 m'],
                  ['Đường kính cột', '500 – 800 mm'],
                  ['Áp lực phun chất gia cố', '6 kG/cm²']
                ]
              },
              {
                type: 'compare',
                title: 'So sánh phun khô và phun ướt',
                head: ['Tiêu chí', 'Phun khô', 'Phun ướt'],
                rows: [
                  ['Chất gia cố', 'Xi măng (vôi) dạng bột, phun bằng khí nén áp lực 6 kG/cm²', 'Vữa xi măng phun vào đất dưới áp suất 20 MPa'],
                  ['Ưu điểm', 'Máy chạy chế độ tự động theo số liệu nạp vào máy tính, tự dừng ở cao độ đầu cột', 'Đường kính cột thay đổi theo chiều sâu tùy kháng cắt của đất nền'],
                  ['Nhược điểm', '–', 'Rất khó điều chỉnh lượng nước trong vữa phù hợp với lượng nước trong đất nên ít được áp dụng']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c7.6',
        title: '7.6. Thi công hạ và nhổ cừ',
        sections: [
          {
            id: 'c7.6.1',
            title: 'Điều kiện công trình, khả năng hạ cừ, chọn tiết diện',
            source: 'Giáo trình mục 8.7, tr.124 – 125',
            blocks: [
              {
                type: 'concept',
                title: 'Thông tin cần có trước khi hạ cừ',
                html: '<p>Điều kiện địa hình, yêu cầu về độ ồn, độ rung, tình trạng công trình cũ lân cận, khả năng giao thông, hệ thống công trình ngầm, điều kiện địa chất thủy văn.</p><p>Thông tin địa chất thủy văn: phân bố các lớp đất; cỡ hạt, hàm lượng và hệ số đồng nhất lớp xen kẹp; độ rỗng và hệ số rỗng; dung trọng; mực nước ngầm; hệ số thấm; độ ẩm; chỉ tiêu sức kháng cắt; kết quả xuyên tĩnh và xuyên động.</p>'
              },
              {
                type: 'compare',
                title: 'Khả năng hạ cừ trong các loại đất nền',
                head: ['Phương pháp', 'Phù hợp', 'Hạn chế'],
                rows: [
                  ['Búa đóng', 'Đất mềm như bùn, cát bụi; trầm tích và đất cát hạt thô rời như cuội sỏi không lẫn đá', 'Trầm tích hạt mịn, trung, thô chặt vừa và lớn, sét cứng, đá mềm đến cứng vừa thì khó khăn; không dùng được trong khu dân cư đô thị'],
                  ['Búa rung', 'Đất cát và cuội sỏi tròn cạnh hay đất mềm', 'Đất khô và đất rời bị nén chặt thêm do rung thì kém hiệu quả; cần nghiên cứu yêu cầu độ rung, độ ồn cho phép'],
                  ['Máy ép thủy lực', 'Đất mềm, bùn hay cát bụi, cát và cuội sỏi tròn cạnh; điều kiện xây chen trong đô thị, khu dân cư', 'Gặp đất cứng, đá hay đất chặt cần biện pháp xử lý cụ thể']
                ]
              },
              {
                type: 'concept',
                title: 'Lựa chọn tiết diện cọc cừ',
                html: '<ul><li>Cừ rộng và dài thường kinh tế hơn tiết diện nhỏ: cùng sức kháng uốn, trọng lượng trên 1 m² nhỏ hơn; ít tấm cừ hơn cho 1 m dài tường nên giá thành giảm.</li><li>Tiết diện phải đóng xuống được độ sâu yêu cầu. Khả năng xuyên phụ thuộc đặc trưng tiết diện, chiều dài, loại thép, tải trọng và thời gian tác dụng.</li><li>Diện tích bề mặt tiết diện càng lớn thì lực yêu cầu khi đóng càng tăng; chọn tiết diện thích hợp để tránh biến dạng đầu cọc cừ.</li></ul>'
              },
              {
                type: 'table',
                title: 'Bảng 8.2. Dung trọng đất rời theo SPT, CPT và nén ngang',
                head: ['DPH n₁₀', 'SPT n₃₀', 'CPT q_s (MN/m²)', 'pl (MN/m²)', 'E_M (MN/m²)', 'Dung trọng'],
                rows: [
                  ['', '< 4', '2,5', '< 0,2', '1,5', 'Rời rạc'],
                  ['3', '4 – 10', '2,5 – 7,0', '0,2 – 0,5', '1,5 – 5,0', 'Rời'],
                  ['3 – 15', '10 – 30', '7,5 – 15', '0,5 – 1,5', '5,0 – 15', 'Chặt vừa'],
                  ['15 – 30', '30 – 50', '15 – 25', '1,5 – 2,5', '15 – 25', 'Chặt'],
                  ['> 30', '> 50', '> 25', '> 2,5', '> 25', 'Rất chặt']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 8.3. Độ cứng đất dính theo SPT, CPT và nén ngang',
                head: ['SPT n₃₀', 'CPT q_s (MN/m²)', 'pl (MN/m²)', 'E_M (MN/m²)', 'Độ cứng', 'S_u (kN/m²)'],
                rows: [
                  ['< 2', '< 0,25', '< 0,15', '1,50', 'Rất mềm', '20'],
                  ['2 – 4', '0,25 – 0,5', '0,15 – 0,35', '1,5 – 5,25', 'Mềm / Mềm – Chặt', '20 – 23 / 40 – 50'],
                  ['4 – 8', '0,5 – 1,0', '0,35 – 0,55', '5,25 – 8,25', 'Chặt / Cứng – Chặt', '50 – 75 / 75 – 100'],
                  ['8 – 15', '1,0 – 2,0', '0,55 – 1,0', '8,25 – 20', 'Cứng', '100 – 150'],
                  ['15 – 30', '2,0 – 4,0', '1,0 – 2,0', '20 – 40', 'Rất cứng', '150 – 200'],
                  ['> 30', '> 4,0', '> 2,0', '> 40', 'Rắn', '> 200']
                ]
              },
              {
                type: 'note',
                html: 'Bản scan Bảng 8.2 ghi dòng thứ hai là “4 - 1,0” ở cột SPT; theo các dòng kế tiếp (10 – 30) đây là 4 – 10. Giáo trình chỉ trình bày các điều kiện chọn phương pháp hạ cừ, không có thông số thi công nhổ cừ.'
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c7-f1', front: 'Cọc ép hiện nay: chiều dài đoạn, tiết diện, sức chịu tải?', back: 'Đoạn 7 – 8 m; tiết diện đến 35×35 cm; sức chịu tải tính toán đến 80 tấn.', source: 'Giáo trình mục 8.2.1, tr.107' },
      { id: 'c7-f2', front: 'Số lượng cọc ép thử?', back: '0,5% – 1% tổng số cọc và không nhỏ hơn 3 cọc cho một công trình; ép thử xong phải nén tĩnh.', source: 'Giáo trình mục 8.2.2, tr.107' },
      { id: 'c7-f3', front: 'Lực nén danh định của thiết bị ép?', back: '≥ 1,4 P_ép max (lực nén lớn nhất theo thiết kế). Mục 8.2.5: máy có sức ép bằng 2 – 2,5 lần sức chịu tải thiết kế.', source: 'Giáo trình mục 8.2.4 – 8.2.5, tr.108' },
      { id: 'c7-f4', front: 'Tốc độ xuyên khi ép cọc?', back: 'Những giây đầu (đoạn mũi và đầu đoạn 2) ≤ 1 cm/s; khi cọc chuyển động đều ≤ 2 cm/s.', source: 'Giáo trình mục 8.2.6, tr.108' },
      { id: 'c7-f5', front: 'Khi nào dừng để nối cọc ép? Nối thế nào?', back: 'Đoạn mũi cách mặt đất chừng 50 cm. Đoạn 2 nghiêng ≤ 1%, gia tải tạo áp lực tiếp xúc 3 – 4 kG/cm² rồi hàn nối.', source: 'Giáo trình mục 8.2.6, tr.108' },
      { id: 'c7-f6', front: 'Ba điều kiện công nhận cọc ép xong?', back: 'Đạt chiều sâu xấp xỉ thiết kế; lực ép 1,5 – 2 lần sức chịu tải cho phép; ngàm vào lớp đất tốt ≥ 3 – 5 lần đường kính cọc.', source: 'Giáo trình mục 8.2.6, tr.109' },
      { id: 'c7-f7', front: 'Ghi lực ép theo chiều sâu?', back: 'Lần đầu khi cọc cắm 30 – 50 cm; mỗi 1 m và khi lực thay đổi đột ngột; từ 0,8 giá trị ép giới hạn tối thiểu thì ghi mỗi 20 cm.', source: 'Giáo trình mục 8.2.7, tr.109' },
      { id: 'c7-f8', front: 'Khoảng cách 2 cọc nhồi thi công liên tiếp?', back: 'Lớn hơn 3 lần đường kính cọc.', source: 'Giáo trình mục 8.3.1, tr.110' },
      { id: 'c7-f9', front: 'Ống vách: kích thước? Ống bao: kích thước?', back: 'Ống vách lớn hơn gầu ~10 cm, dài ~6 m, nhô 0,6 m. Ống bao Ø = 1,7 Ø ống vách, cao 1 m, cắm 30 – 40 cm, lỗ Ø10 cm thu bentonite.', source: 'Giáo trình mục 8.3.2, tr.110 – 111' },
      { id: 'c7-f10', front: 'Thông số khoan tạo lỗ?', back: 'Cần quay 20 – 30 vòng/phút; 8 – 15 m³/h với cọc D1000 – 1200; kéo gầu 0,3 – 0,5 m/s; độ nghiêng cọc ≤ 1%.', source: 'Giáo trình mục 8.3.2, tr.111 – 112' },
      { id: 'c7-f11', front: 'Thông số dung dịch bentonite?', back: 'Cát < 6%; dung trọng 1,05 – 1,15; nhớt 18 – 45 s; pH 7 – 9; trộn 30 – 50 kg/m³; cao hơn MNN 1,2 – 1,5 m.', source: 'Giáo trình mục 8.3.2, tr.112' },
      { id: 'c7-f12', front: 'Tiêu chuẩn hố khoan sạch sau thổi rửa?', back: 'Thổi 20 – 30 phút; bùn lắng ≤ 10 cm; dung dịch đáy hố γ = 1,04 – 1,20 g/cm³, η = 20 – 30 s, pH = 9 – 12.', source: 'Giáo trình mục 8.3.3, tr.114' },
      { id: 'c7-f13', front: 'Con kê lồng thép cọc nhồi?', back: 'Cách nhau 3 – 6 m theo chiều dài, 4 – 6 cái mỗi mặt cắt; lồng treo trên 2 ống thép dưới đai tăng cường cách đầu lồng ~1,5 m.', source: 'Giáo trình mục 8.3.4, tr.113' },
      { id: 'c7-f14', front: 'Ống đổ bê tông cọc nhồi?', back: 'Thép dày ~3 mm, Ø25 – 30 cm, đoạn 0,5 – 6 m; đáy cách đáy hố 20 cm; luôn ngập trong BT 2 – 3 m.', source: 'Giáo trình mục 8.3.5 – 8.3.6, tr.114 – 116' },
      { id: 'c7-f15', front: 'Bê tông cọc nhồi: độ sụt, xi măng, tốc độ, thời gian?', back: 'Sụt 18 ± 1 cm; XM ≥ 350 kg/m³; ~0,6 m³/phút; một cọc ≤ 4 giờ; đổ hết trong ~1,5 giờ từ khi trộn; đổ vượt ~1,2 m.', source: 'Giáo trình mục 8.3.6, tr.115 – 116' },
      { id: 'c7-f16', front: 'Cọc Barrette: tường dẫn, đốt tường, cốt thép, bê tông?', back: 'Tường dẫn sâu 1 – 1,5 m; đốt 4 – 6 m; thép chủ cách ≥ 170 – 200 mm; BT mác ≤ 300, cốt liệu ≤ 50 mm, sụt 18 – 20 cm.', source: 'Giáo trình mục 8.4, tr.117 – 119' },
      { id: 'c7-f17', front: 'Cọc cát: phạm vi dùng và không dùng?', back: 'Đất yếu dày ≥ 3 m. Không dùng khi e_nc > 1 hoặc lớp yếu < 2 m (dùng đệm cát).', source: 'Giáo trình mục 8.5.1, tr.120 – 121' },
      { id: 'c7-f18', front: 'Kỹ thuật thi công cọc cát?', back: 'Chừa 1 m đất; ống Ø40 – 50 cm; nhồi cát cao ~1 m; rung 15 – 20 s, rút 0,5 m, rung 10 – 15 s; rút dần vừa rút vừa rung.', source: 'Giáo trình mục 8.5.2, tr.121' },
      { id: 'c7-f19', front: 'Kiểm tra nền cọc cát bằng xuyên và bàn nén?', back: 'p_t > 10000 kPa và p_d > 8000 kPa thì I_D = 0,70 – 0,80; bàn nén ≥ 4 m², chùm ≥ 3 cọc. Cường độ nền tăng 2 – 2,5 lần.', source: 'Giáo trình mục 8.5.2, tr.121' },
      { id: 'c7-f20', front: 'Thông số cột xi măng đất phun khô?', back: 'Quay 100 – 230 v/ph; rút 10 – 25 mm/vòng; chất gia cố 50 – 250 kg/m³; dài ≤ 21 m; Ø500 – 800 mm; áp lực 6 kG/cm²; nền ≥ 0,3 – 0,35 kg/cm².', source: 'Giáo trình mục 8.6.1, tr.122 – 123' },
      { id: 'c7-f21', front: 'Phun ướt khác phun khô thế nào?', back: 'Phun vữa xi măng dưới áp suất 20 MPa; đường kính cột thay đổi theo kháng cắt; khó điều chỉnh lượng nước nên ít dùng.', source: 'Giáo trình mục 8.6.2, tr.123' },
      { id: 'c7-f22', front: 'Hạ cừ bằng búa đóng, búa rung, ép thủy lực hợp với đất nào?', back: 'Búa đóng: đất mềm, cát bụi, cuội sỏi rời (không dùng trong khu dân cư). Búa rung: cát, cuội sỏi tròn cạnh, đất mềm. Ép thủy lực: đất mềm, bùn, cát; hợp xây chen đô thị.', source: 'Giáo trình mục 8.7.2, tr.125' }
    ]
  },
/* ===================================================================
     CHƯƠNG 8. CÔNG TÁC VÁN KHUÔN
     Nguồn: Slide KTTC1 Ch8; TCVN 4453:1995 mục 3 và Phụ lục A
     =================================================================== */
  {
    id: 'c8',
    number: 8,
    title: 'Công tác ván khuôn',
    source: 'Slide KTTC1 Ch8; TCVN 4453:1995 mục 3, Phụ lục A',
    summary: 'Nguyên tắc và yêu cầu ván khuôn; phân loại; các bộ phận; cấu tạo, lắp dựng, tháo dỡ và tính toán ván khuôn móng, cột, dầm, sàn, tường; kiểm tra nghiệm thu; tháo dỡ theo TCVN 4453; tải trọng và điều kiện tính toán theo Phụ lục A.',
    lessons: [
      {
        id: 'c8.1',
        title: '8.1. Nguyên tắc, yêu cầu và phân loại ván khuôn',
        sections: [
          {
            id: 'c8.1.1',
            title: 'Nguyên tắc thiết kế, lắp dựng và yêu cầu kỹ thuật',
            source: 'Slide Ch8 tr.2 – 3; TCVN 4453 mục 3.1 – 3.2',
            blocks: [
              {
                type: 'concept',
                title: 'Hai nguyên tắc cơ bản',
                html: '<p><b>Nguyên tắc tạo hình</b>: thiết kế và lắp dựng đúng hình dáng, kích thước bộ phận kết cấu; bề mặt BT sau khi tháo ván khuôn phải nhẵn, phẳng.</p><p><b>Nguyên tắc ổn định</b>: đảm bảo độ cứng, không cong vênh; chịu được trọng lượng bản thân, trọng lượng BT và các tải trọng khi đổ, đầm; chỉ đặt ván khuôn tầng trên sau khi đã cố định ván khuôn tầng dưới.</p>'
              },
              {
                type: 'concept',
                title: 'Yêu cầu kỹ thuật chung',
                html: '<ul><li>Kín khít (TCVN 3.1.2: không làm mất nước xi măng khi đổ và đầm, bảo vệ BT mới đổ dưới tác động thời tiết).</li><li>Gọn, nhẹ, thuận tiện lắp dựng và tháo dỡ; không gây khó khăn cho đặt cốt thép, đổ và đầm BT (TCVN 3.1.1).</li><li>An toàn khi sử dụng; vệ sinh sạch sẽ.</li><li>Sử dụng nhiều lần: gỗ 5 – 7 lần; thép 50 – 200 lần.</li><li>Ván khuôn ghép sẵn thành khối, tấm lớn phải vững chắc khi cẩu lắp, tránh va chạm kết cấu đã lắp.</li><li>Dựng ván khuôn ở độ cao &lt; 6 m được dùng giá đỡ để đứng thao tác; &gt; 6 m phải dùng sàn thao tác.</li></ul>'
              },
              {
                type: 'concept',
                title: 'Vật liệu theo TCVN 4453',
                html: '<p>Cốp pha đà giáo có thể làm bằng gỗ, hoành bè, thép, bê tông đúc sẵn hoặc chất dẻo; đà giáo có thể dùng tre, luồng, bương. Chọn vật liệu theo điều kiện cụ thể và hiệu quả kinh tế. Gỗ theo TCVN 1075:1971; cốp pha kim loại nên dùng phù hợp khả năng luân chuyển nhiều lần.</p>'
              }
            ]
          },
          {
            id: 'c8.1.2',
            title: 'Phân loại ván khuôn',
            source: 'Slide Ch8 tr.4 – 11',
            blocks: [
              {
                type: 'compare',
                title: 'Phân loại theo vật liệu',
                head: ['Loại', 'Cấu tạo', 'Phạm vi sử dụng'],
                rows: [
                  ['Gỗ', 'Gỗ tấm tự nhiên (nhóm VI trở lên) hoặc ván gỗ dán', 'Công trình quy mô nhỏ (nhà dân…), độ luân chuyển ít'],
                  ['Kim loại', 'Tấm tôn mỏng với khung cứng bằng thép hình', 'Công trình lớn, nhiều tầng, độ luân chuyển nhiều'],
                  ['Hỗn hợp gỗ – thép', 'Tấm gỗ dán với khung cứng kim loại', 'Công trình không lớn lắm, độ luân chuyển không nhiều'],
                  ['BTCT hoặc xây gạch', 'Tấm BT hay mảng tường gạch có sẵn làm khuôn, giữ lại luôn trong công trình', 'Bể ngầm…'],
                  ['Nhựa plastic', 'Không thấm nước, không rỉ sét, bền, chịu va đập; dùng khoảng 100 lần', 'Hiệu quả cho ván sàn']
                ]
              },
              {
                type: 'concept',
                title: 'Phân loại theo cấu kiện',
                html: '<p>Ván khuôn móng, cột, dầm, sàn, tường.</p>'
              },
              {
                type: 'compare',
                title: 'Phân loại theo kỹ thuật lắp dựng',
                head: ['Loại', 'Đặc điểm', 'Ưu / nhược, phạm vi'],
                rows: [
                  ['Cố định', 'Gia công từng bộ phận tại công trường cho một hay một số loại kết cấu; chủ yếu gỗ ván dày 2,5 – 4 cm', 'Ưu: dễ sản xuất. Nhược: tốn gỗ, không kinh tế; liên kết bằng đinh nên chóng hỏng, luân chuyển kém'],
                  ['Định hình (luân lưu)', 'Sản xuất thành môđun trong nhà máy, bằng thép, gỗ – thép hay nhựa; phải tổ hợp khi lắp', 'Dùng cho nhiều loại kết cấu; tiện lợi, dễ bảo quản và sử dụng'],
                  ['Di chuyển theo phương đứng (leo, trượt)', 'Tổ hợp ván khuôn quanh chu vi và bên trong; đổ xong một mức thì nâng toàn bộ lên mức tiếp theo', 'Công trình cao, tiết diện không đổi: xilô, lõi, vách nhà cao tầng'],
                  ['Di chuyển theo phương ngang', 'Ván khuôn liên kết vào khung đỡ chạy trên bánh xe theo chiều dài công trình', 'Công trình chạy dài, tiết diện không đổi: tuynen, đường hầm, mái nhà công nghiệp']
                ]
              }
            ]
          },
          {
            id: 'c8.1.3',
            title: 'Các bộ phận của hệ ván khuôn',
            source: 'Slide Ch8 tr.12 – 15',
            blocks: [
              {
                type: 'table',
                title: 'Các bộ phận và kích thước thường dùng',
                head: ['Bộ phận', 'Công dụng', 'Vật liệu, kích thước'],
                rows: [
                  ['Tấm ván khuôn', 'Tiếp xúc trực tiếp với BT, tạo hình kết cấu, tiếp nhận tải trọng', 'Thép, gỗ, nhựa, tre ép; liên kết bằng nẹp gỗ hoặc móc thép'],
                  ['Nẹp', 'Liên kết và tham gia chịu lực', 'Gỗ thanh hoặc thép; 4×4 cm hoặc 4×6 cm'],
                  ['Thanh chống xiên', 'Gia cố cho tấm ván khuôn', 'Gỗ thanh hoặc thép hình; 4×4 cm hoặc 4×6 cm'],
                  ['Thanh cữ', 'Cố định khoảng cách giữa 2 tấm ván khuôn đối diện (dầm đơn, tăng ổn định 2 ván thành)', 'Gỗ thanh hoặc thép hình'],
                  ['Cột chống', 'Chống đỡ ván khuôn', 'Gỗ cây, gỗ thanh hoặc thép ống; 8×8, 10×10 hoặc 12×12 cm; dài 3 – 4,5 m'],
                  ['Nêm', 'Vi chỉnh chiều cao cột chống, tháo lắp dễ, cố định gông cột', 'Gỗ'],
                  ['Bản đệm', 'Ở chân cột chống hoặc chân ống giáo, giảm ứng suất cục bộ', 'Gỗ hoặc thép; 10×10 hoặc 15×15 cm, dày 1 – 2 cm. Chiều cao nêm và bản đệm ~10 – 15 cm']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c8.2',
        title: '8.2. Ván khuôn móng và cột',
        sections: [
          {
            id: 'c8.2.1',
            title: 'Ván khuôn móng',
            source: 'Slide Ch8 tr.17 – 22',
            blocks: [
              {
                type: 'concept',
                title: 'Cấu tạo ván khuôn móng đơn giật cấp, móng cốc',
                html: '<ul><li>Gồm các hộp ván khuôn chữ nhật hay vuông chồng lên nhau, mỗi bậc 4 tấm (2 cặp); chiều cao mỗi tấm lớn hơn chiều cao bậc móng khoảng 5 cm; khoảng cách các nẹp ~15 – 25 cm.</li><li>Tấm trong cố định bằng nẹp cữ; tấm ngoài cố định bằng nẹp giữ thành, thép giằng, chống xiên; liên kết bằng đinh.</li><li>Móng cốc: cấu tạo một hộp gỗ không đáy có hai nẹp ngang cố định vào thành ván khuôn móng để tạo cốc.</li><li>Bộ phận (Hình 2): ván khuôn, nẹp đứng, nẹp cữ, nẹp giữ thành, chống xiên, chống ngang, con bọ, bản đệm, thanh cữ, dây thép giằng.</li></ul>'
              },
              {
                type: 'concept',
                title: 'Ván khuôn móng băng',
                html: '<p>Có loại tạo vát và không tạo vát. Bộ phận: ván thành, nẹp đứng, thanh giằng, cọc thế, thanh văng ngang, thanh cữ, thanh chống, bản đệm, nẹp ngang.</p>'
              },
              {
                type: 'concept',
                title: 'Sơ đồ tính ván khuôn móng',
                html: '<p>Ván khuôn móng tính như <b>dầm liên tục có đầu thừa, gối tựa là các nẹp</b>. Khoảng cách nẹp tính theo điều kiện cường độ và điều kiện biến dạng. Tải trọng ngang gồm áp lực của hỗn hợp BT mới đổ $q^{tc} = \\gamma H$ và tải trọng động khi đổ BT (theo phương pháp đổ, TCVN Bảng A.2).</p>'
              }
            ]
          },
          {
            id: 'c8.2.2',
            title: 'Ván khuôn cột: cấu tạo, lắp dựng, tháo dỡ, tính toán',
            source: 'Slide Ch8 tr.23 – 32',
            blocks: [
              {
                type: 'concept',
                title: 'Cấu tạo ván khuôn cột vuông',
                html: '<ul><li>Hình hộp không nắp, không đáy, gia cố bằng nẹp, gông, thanh chống và dây tăng đơ.</li><li>Ván dày ~2 – 3 cm, rộng 20 – 30 cm, liên kết bằng nẹp.</li><li>Phía cạnh lớn đặt 1 cửa đổ bê tông và 1 cửa vệ sinh (chân cột).</li><li>Khung định vị chân cột bằng gỗ hoặc thép (mẩu gỗ chôn sẵn trong BT, đinh, thép hình, bu lông, nẹp gỗ).</li><li>Bộ phận (Hình 5): ván thành, nẹp liên kết, gông cột, khung định vị chân cột, cửa vệ sinh, thanh chống, tăng đơ, móc thép chờ sẵn, thanh gỗ tạo điểm tựa, chốt.</li><li>Cột đổ liền dầm: khung gia cường chữ U liên kết với ván bằng đinh đóng mũ chìm từ trong ra.</li></ul>'
              },
              {
                type: 'process',
                title: 'Trình tự lắp dựng ván khuôn cột',
                steps: [
                  { title: 'Xác định tim, cao độ', text: 'Xác định tim cột và cao độ dừng đổ.' },
                  { title: 'Kiểm tra', text: 'Kiểm tra và điều chỉnh.' },
                  { title: 'Mốc chân cột', text: 'Thi công mốc ở chân cột.' },
                  { title: 'Cốt thép', text: 'Chỉnh thép chờ, lắp dựng cốt thép cột.' },
                  { title: 'Lắp ván', text: 'Lắp ván khuôn.' },
                  { title: 'Nẹp, gông', text: 'Lắp nẹp, gông.' },
                  { title: 'Cân chỉnh, ổn định', text: 'Cân chỉnh tim cốt, lắp dây giằng, chống xiên, tăng đơ, văng chân.' }
                ]
              },
              {
                type: 'concept',
                title: 'Tháo dỡ ván khuôn cột',
                html: '<p>Theo nguyên lý <b>lắp trước tháo sau, lắp sau tháo trước</b>. Chú ý tấm ván có thể dính vào BT cột gây hư hỏng bề mặt.</p>'
              },
              {
                type: 'concept',
                title: 'Sơ đồ tính ván khuôn cột',
                html: '<p>Ván khuôn cột tính như <b>dầm liên tục, gối tựa là các gông cột</b>. Khoảng cách gông tính theo điều kiện cường độ và biến dạng. Tải trọng ngang: tải trọng đổ và áp lực BT mới đổ $q^{tc} = \\gamma H$, với H là chiều cao mỗi lớp hỗn hợp BT, $H \\le R$ (R: bán kính tác dụng của đầm).</p>'
              }
            ]
          }
        ]
      },
      {
        id: 'c8.3',
        title: '8.3. Ván khuôn dầm, sàn, tường',
        sections: [
          {
            id: 'c8.3.1',
            title: 'Ván khuôn dầm và sàn',
            source: 'Slide Ch8 tr.33 – 43',
            blocks: [
              {
                type: 'concept',
                title: 'Cấu tạo',
                html: '<ul><li>Dầm đơn (Hình 11): ván thành, ván đáy, nẹp đứng, nẹp giữ chân ván thành, chống xiên, thanh cữ, con bọ, cột chống chữ T; dầm phụ có ván thành và ván đáy riêng; khung đỡ chữ U.</li><li>Ván sàn: liên kết khoảng 4 tấm thành một tấm lớn, kê lên xà gồ; xà gồ đỡ bởi cột chống; ván sàn đặt trên ván thành dầm; quanh chu vi là ván diềm.</li><li>Hình mặt cắt minh họa (tr.37) ghi khoảng cách hệ cột chống dưới sàn: l₂ = 0,8 – 1,2 m theo phương nhịp B và l₁ ≤ l₂, khoảng 0,7 – 1 m theo phương nhịp L.</li></ul>'
              },
              {
                type: 'process',
                title: 'Lắp dựng ván khuôn dầm',
                steps: [
                  { title: 'Xác định vị trí dầm', text: 'Xác định vị trí dầm.' },
                  { title: 'Dầm chính trước', text: 'Dầm chính lắp trước; mặt bên chừa vị trí đón dầm phụ.' },
                  { title: 'Ván đáy', text: 'Lắp ván đáy trước, hai đầu kê tạm lên khung gia cường tại cột hay dầm chính, căn chỉnh.' },
                  { title: 'Ván thành', text: 'Lắp ván thành, căn chỉnh và cố định bằng thanh chống.' },
                  { title: 'Căn chỉnh tổng thể', text: 'Căn chỉnh cao độ, vị trí hệ ván khuôn rồi giằng cố định các cột chống.' }
                ]
              },
              {
                type: 'process',
                title: 'Lắp dựng ván khuôn dầm – sàn',
                steps: [
                  { title: 'Định vị', text: 'Xác định vị trí ván khuôn dầm, sàn bằng máy trắc đạc hoặc thước thép.' },
                  { title: 'Ván khuôn dầm', text: 'Lắp dựng ván khuôn dầm.' },
                  { title: 'Xà gồ, cột chống', text: 'Lắp hệ xà gồ sàn – cột chống, căn chỉnh cao độ và vị trí bằng máy trắc đạc và nêm.' },
                  { title: 'Ván sàn', text: 'Rải các ván khuôn sàn, ván diềm.' },
                  { title: 'Chỉnh cao độ', text: 'Điều chỉnh cao độ ván sàn đúng thiết kế bằng nêm ở chân cột chống xà gồ.' }
                ]
              },
              {
                type: 'process',
                title: 'Tháo dỡ ván khuôn dầm – sàn (ngược trình tự lắp)',
                steps: [
                  { title: 'Hạ cột chống', text: 'Hạ chân cột chống sàn và dầm bằng cách gõ nêm.' },
                  { title: 'Tháo ván sàn', text: 'Tách các tấm ván sàn khỏi BT, nghiêng tấm ván để tháo khỏi hệ cột chống.' },
                  { title: 'Ván diềm', text: 'Ván diềm ngập vào BT nên dùng xà beng đập ra.' },
                  { title: 'Ván đáy dầm', text: 'Làm tương tự với ván đáy dầm.' },
                  { title: 'Cột chống', text: 'Tháo xong ván đáy dầm và ván sàn thì tháo các cột chống.' }
                ]
              },
              {
                type: 'compare',
                title: 'Sơ đồ tính các bộ phận ván khuôn dầm, sàn',
                head: ['Bộ phận', 'Sơ đồ', 'Tải trọng', 'Cần xác định'],
                rows: [
                  ['Ván sàn', 'Cắt dải rộng 1 m, dầm liên tục gối lên xà gồ', 'Thẳng đứng', 'Khoảng cách xà gồ (bền + biến dạng)'],
                  ['Xà gồ', 'Dầm liên tục gối lên cột chống', 'Tải ván sàn truyền xuống + bản thân xà gồ', 'Khoảng cách cột chống; kiểm tra cột chống chịu nén'],
                  ['Ván đáy dầm', 'Dầm liên tục gối lên cột chống', 'Thẳng đứng', 'Khoảng cách cột chống (hoặc chiều dày ván); kiểm tra cột chống chữ T'],
                  ['Ván thành dầm', 'Dầm liên tục gối lên nẹp', 'Ngang', 'Khoảng cách nẹp']
                ]
              }
            ]
          },
          {
            id: 'c8.3.2',
            title: 'Ván khuôn tường, vách',
            source: 'Slide Ch8 tr.45 – 46',
            blocks: [
              {
                type: 'concept',
                title: 'Cấu tạo',
                html: '<ul><li>2 tấm ván thành đặt đứng, liên kết bằng hệ sườn dọc, ngang (thép hình hoặc gỗ thanh); khoảng cách sườn dọc phải tính toán.</li><li>Chân ván định vị bằng mốc gỗ hoặc thép; thanh cữ thép giữ khoảng cách 2 tấm.</li><li>Ổn định tổng thể bằng chống xiên, dây tăng đơ thép.</li></ul>'
              },
              {
                type: 'process',
                title: 'Lắp dựng ván khuôn vách',
                steps: [
                  { title: 'Mốc', text: 'Giác mốc vị trí vách, lắp mốc định vị.' },
                  { title: 'Chuẩn bị ván', text: 'Quét chống dính, đặt chi tiết chôn sẵn, kiểm tra trước khi lắp.' },
                  { title: 'Ván bên thứ nhất', text: 'Đưa vào vị trí, lắp cây chống và gia cố tạm một bên.' },
                  { title: 'Cốt thép, đường ống', text: 'Buộc cốt thép vách, đặt đường ống điện nước, lắp bu lông giằng và ống bao ngoài.' },
                  { title: 'Ván bên còn lại', text: 'Lắp ván bên còn lại, cây chống, gia cố tạm.' },
                  { title: 'Điều chỉnh', text: 'Điều chỉnh kích thước, vặn chặt bu lông giằng, chỉnh thẳng đứng toàn khối, chống chắc.' },
                  { title: 'Kiểm tra, liên kết', text: 'Kiểm tra toàn diện, liên kết với ván khuôn vách, cột bên cạnh, chèn khe nối.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c8.4',
        title: '8.4. Kiểm tra, nghiệm thu và tháo dỡ (TCVN 4453)',
        sections: [
          {
            id: 'c8.4.1',
            title: 'Kiểm tra và nghiệm thu',
            source: 'Slide Ch8 tr.47 – 48; TCVN 4453 mục 3.4 – 3.5, Bảng 1, 2',
            blocks: [
              {
                type: 'concept',
                title: 'Yêu cầu khi lắp dựng (TCVN 3.4)',
                html: '<ul><li>Bề mặt cốp pha tiếp xúc BT phải được chống dính.</li><li>Cốp pha thành bên lắp sao cho tháo sớm được mà không ảnh hưởng phần cốp pha, đà giáo còn lưu lại chống đỡ.</li><li>Trụ chống đặt vững chắc trên nền cứng, không trượt, không biến dạng.</li><li>Có mốc trắc đạc để kiểm tra tim trục, cao độ; tính toán số lượng, vị trí dây chằng, móc neo.</li><li>Cấu tạo lỗ ở phía dưới để thoát nước và rác khi cọ rửa, bịt kín trước khi đổ BT.</li><li>Cốp pha vòm và dầm khẩu độ &gt; 4 m phải có độ vồng thi công $f = 3L/1000$ (L tính bằng m).</li></ul>'
              },
              {
                type: 'table',
                title: 'Bảng 1 (rút gọn). Yêu cầu kiểm tra cốp pha, đà giáo',
                head: ['Nội dung kiểm tra', 'Phương pháp', 'Yêu cầu'],
                rows: [
                  ['Hình dáng, kích thước', 'Bằng mắt, thước', 'Phù hợp kết cấu thiết kế'],
                  ['Độ phẳng giữa các tấm ghép', 'Bằng mắt', 'Gồ ghề giữa các tấm ≤ 3 mm'],
                  ['Độ kín khít', 'Bằng mắt', 'Không mất nước xi măng khi đổ, đầm'],
                  ['Chi tiết chôn ngầm, đặt sẵn', 'Đo kích thước, vị trí, số lượng', 'Đúng quy định'],
                  ['Chống dính', 'Bằng mắt', 'Phủ kín các mặt tiếp xúc BT'],
                  ['Vệ sinh', 'Bằng mắt', 'Không còn rác, bùn đất, chất bẩn'],
                  ['Độ ẩm cốp pha gỗ', 'Bằng mắt', 'Đã tưới nước trước khi đổ BT'],
                  ['Đà giáo, cột chống', 'Bằng mắt, lắc mạnh cột chống, nêm', 'Đúng kích thước, số lượng, vị trí; kê đệm trên nền cứng; giằng chéo, giằng ngang đủ']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 2 (trích). Sai lệch cho phép của cốp pha, đà giáo đã lắp dựng (mm)',
                head: ['Sai lệch', 'Mức cho phép'],
                rows: [
                  ['Khoảng cách cột chống, cấu kiện chịu uốn: trên mỗi mét dài / toàn khẩu độ', '25 / 75'],
                  ['Mặt phẳng cốp pha so với phương đứng: trên mỗi mét dài', '5'],
                  ['… trên toàn chiều cao: móng', '20'],
                  ['… tường, cột đỡ sàn toàn khối cao dưới 5 m / trên 5 m', '10 / 15'],
                  ['… cột khung liên kết bằng dầm; dầm và vòm', '10; 5'],
                  ['Trục cốp pha so với thiết kế: móng / tường và cột / dầm xà và vòm', '15 / 8 / 10'],
                  ['Trục cốp pha trượt, leo, di động so với trục công trình', '10']
                ]
              },
              {
                type: 'concept',
                title: 'Kiểm tra theo slide',
                html: '<p>Ván khuôn: trục, cao trình, vị trí; độ phẳng; mức gồ ghề; độ kín khít; hình dáng, kích thước; chi tiết chôn ngầm; lớp chống dính; vệ sinh trong lòng ván; tưới nước ván gỗ trước khi đổ. Hệ cột chống, dàn giáo: kích thước, số lượng, chủng loại; kê đệm trên nền cứng; hạn chế nối cột chống; hệ giằng ngang theo thiết kế.</p>'
              }
            ]
          },
          {
            id: 'c8.4.2',
            title: 'Tháo dỡ cốp pha đà giáo',
            source: 'Slide Ch8 tr.49 – 50; TCVN 4453 mục 3.6, Bảng 3',
            blocks: [
              {
                type: 'concept',
                title: 'Nguyên tắc tháo dỡ',
                html: '<ul><li>Chỉ tháo khi BT đạt cường độ cần thiết để kết cấu chịu được trọng lượng bản thân và các tải trọng thi công sau; tránh ứng suất đột ngột, va chạm mạnh.</li><li>Bộ phận không chịu lực sau khi BT đóng rắn (thành dầm, cột, tường): tháo khi BT đạt cường độ <b>trên 50 N/cm²</b> (TCVN 3.6.2).</li><li>Bộ phận chịu lực (đáy dầm, sàn, cột chống): nếu thiết kế không chỉ dẫn thì tháo theo Bảng 3.</li><li>Ô văng, công xôn, sê nô: chỉ tháo cột chống và cốp pha đáy khi BT đạt đủ mác thiết kế và đã có đối trọng chống lật.</li><li>Nhà nhiều tầng: giữ lại toàn bộ đà giáo, cột chống ở tấm sàn kề dưới tấm sàn sắp đổ; tháo từng bộ phận ở tấm sàn dưới nữa và giữ lại các cột chống “an toàn” cách nhau 3 m dưới các dầm nhịp lớn hơn 4 m.</li><li>Chất toàn bộ tải trọng lên kết cấu chỉ khi BT đạt cường độ thiết kế.</li></ul>'
              },
              {
                type: 'table',
                title: 'Bảng 3. Cường độ BT tối thiểu để tháo cốp pha đà giáo chịu lực (chưa chất tải)',
                head: ['Loại kết cấu', 'Cường độ tối thiểu (%R₂₈)', 'Thời gian (ngày)'],
                rows: [
                  ['Bản, dầm, vòm khẩu độ nhỏ hơn 2 m', '50 (và không nhỏ hơn 80 N/cm²)', '7'],
                  ['Bản, dầm, vòm khẩu độ 2 – 8 m', '70', '10'],
                  ['Bản, dầm, vòm khẩu độ lớn hơn 8 m', '90', '23']
                ]
              },
              {
                type: 'note',
                html: 'Slide ghi ván không chịu lực tháo khi BT đạt <b>50 kG/cm²</b> (khoảng 2 ngày). TCVN 4453 mục 3.6.2 ghi <b>trên 50 N/cm²</b> (≈ 5 kG/cm²). Web lấy theo TCVN. Các trị số Bảng 3 chưa xét ảnh hưởng của phụ gia.'
              },
              {
                type: 'exam',
                html: 'Hay hỏi: Bảng 3 <b>&lt; 2 m: 50% – 7 ngày; 2 – 8 m: 70% – 10 ngày; &gt; 8 m: 90% – 23 ngày</b>; cột chống an toàn <b>cách 3 m dưới dầm nhịp &gt; 4 m</b>; độ vồng <b>3L/1000 khi L &gt; 4 m</b>; luân chuyển <b>gỗ 5 – 7, thép 50 – 200 lần</b>.'
              }
            ]
          }
        ]
      },
      {
        id: 'c8.5',
        title: '8.5. Tải trọng và tính toán ván khuôn (TCVN 4453 Phụ lục A)',
        sections: [
          {
            id: 'c8.5.1',
            title: 'Tải trọng tiêu chuẩn và hệ số vượt tải',
            source: 'TCVN 4453 Phụ lục A, mục A.1 – A.2, Bảng A.1 – A.3',
            blocks: [
              {
                type: 'table',
                title: 'Tải trọng thẳng đứng (A.1.1)',
                head: ['Tải trọng', 'Trị số tiêu chuẩn', 'Hệ số vượt tải (Bảng A.3)'],
                rows: [
                  ['Khối lượng cốp pha đà giáo', 'Theo bản vẽ; gỗ khô nhóm III 600 – 730, nhóm IV 550 – 610, nhóm V 500 – 540, nhóm VI ≤ 490 kg/m³', '1,1'],
                  ['Bê tông nặng thông thường', '2500 kg/m³', '1,2'],
                  ['Cốt thép', 'Theo thiết kế; không có số liệu lấy 100 kg/m³ BTCT', '1,2'],
                  ['Người và dụng cụ thi công', 'Cốp pha sàn, vòm: 250 daN/m²; nẹp gia cường: 150 daN/m²; cột chống: 100 daN/m²', '1,3'],
                  ['Đầm rung', '200 daN/m²', '1,3']
                ]
              },
              {
                type: 'table',
                title: 'Tải trọng ngang (A.1.2) và Bảng A.2 – tải trọng động khi đổ BT',
                head: ['Tải trọng / biện pháp đổ', 'Trị số tiêu chuẩn', 'Hệ số vượt tải'],
                rows: [
                  ['Gió', 'Lấy 50% tải trọng gió tiêu chuẩn', '–'],
                  ['Áp lực ngang BT mới đổ (Bảng A.1)', 'Đầm dùi: $P = \\gamma H$ khi $H \\le R$', '1,3'],
                  ['Đổ bằng máy, ống vòi voi hoặc trực tiếp bằng đường ống từ máy bơm BT', '400 daN/m²', '1,3'],
                  ['Đổ trực tiếp từ thùng dung tích < 0,2 m³', '200 daN/m²', '1,3'],
                  ['Đổ trực tiếp từ thùng 0,2 – 0,8 m³', '400 daN/m²', '1,3'],
                  ['Đổ trực tiếp từ thùng > 0,8 m³', '600 daN/m²', '1,3']
                ]
              },
              {
                type: 'formula',
                title: 'Áp lực ngang của hỗn hợp BT mới đổ (đầm dùi)',
                tex: 'P = \\gamma H \\quad (H \\le R)',
                symbols: [
                  ['P', 'Áp lực ngang tối đa', 'daN/m²'],
                  ['\\gamma', 'Khối lượng thể tích hỗn hợp BT đã đầm chặt', 'daN/m³'],
                  ['H', 'Chiều cao mỗi lớp hỗn hợp BT', 'm'],
                  ['R', 'Bán kính tác dụng của đầm dùi, TCVN khuyên lấy R = 0,7 m (đầm ngoài R₁ = 1,0 m)', 'm']
                ],
                html: 'Bảng A.1 còn công thức theo tốc độ đổ V (m/h) với hệ số k₁ (độ sụt: 0,8 / 1,0 / 1,2) và k₂ (nhiệt độ: 1,15 → 0,85) cho trường hợp lớp đổ cao; bài tập trên web dùng $P = \\gamma H$.'
              },
              {
                type: 'concept',
                title: 'Quy tắc tổ hợp',
                html: '<ul><li>Tính theo khả năng chịu lực: tải trọng tiêu chuẩn nhân hệ số vượt tải Bảng A.3 → $q^{tt}$.</li><li>Tính về biến dạng: tải trọng <b>không</b> nhân hệ số vượt tải → $q^{tc}$.</li><li>Khi xét tải tạm thời cùng tải gió, mọi tải (trừ tải bản thân) nhân thêm 0,9.</li><li>Ổn định chống lật: xét đồng thời gió và khối lượng bản thân; hệ số vượt tải gió 1,2, tải chống lật 0,8; hệ số an toàn chống lật ≥ 1,25.</li><li>Mặt cốp pha sàn, dầm kiểm tra lại với tải tập trung: người và dụng cụ 130 daN, xe cải tiến chở đầy BT 350 daN.</li></ul>'
              }
            ]
          },
          {
            id: 'c8.5.2',
            title: 'Điều kiện bền và biến dạng',
            source: 'TCVN 4453 Phụ lục A.3; File giải đề (đề 2, 4)',
            blocks: [
              {
                type: 'formula',
                title: 'Điều kiện bền (dầm liên tục)',
                tex: '\\sigma = \\frac{M}{W} \\le [\\sigma],\\quad M = \\frac{q^{tt} l^2}{10},\\quad W = \\frac{b\\delta^2}{6} \\;\\Rightarrow\\; l \\le \\sqrt{\\frac{10[\\sigma]W}{q^{tt}}}',
                symbols: [
                  ['q^{tt}', 'Tải trọng tính toán phân bố trên dải ván rộng b', 'kG/cm'],
                  ['l', 'Khoảng cách gối tựa (nẹp, gông, xà gồ, cột chống)', 'cm'],
                  ['b, \\delta', 'Bề rộng dải và chiều dày ván', 'cm'],
                  ['[\\sigma]', 'Ứng suất cho phép của gỗ', 'kG/cm²']
                ],
                html: 'Ván tính như dầm liên tục nên lấy $M = ql^2/10$ (theo file giải đề).'
              },
              {
                type: 'formula',
                title: 'Điều kiện biến dạng',
                tex: 'f = \\frac{q^{tc} l^4}{128EI} \\le [f],\\quad I = \\frac{b\\delta^3}{12},\\quad [f] = \\frac{l}{400}\\ \\text{hoặc}\\ \\frac{l}{250}',
                symbols: [
                  ['q^{tc}', 'Tải trọng tiêu chuẩn (không nhân hệ số vượt tải)', 'kG/cm'],
                  ['E', 'Mô đun đàn hồi của gỗ (đề thi thường cho 1,1·10⁵)', 'kG/cm²'],
                  ['I', 'Mô men quán tính tiết diện dải ván', 'cm⁴']
                ],
                html: 'TCVN A.3: độ võng ≤ <b>1/400 nhịp</b> với cốp pha bề mặt lộ ra ngoài; ≤ <b>1/250 nhịp</b> với bề mặt bị che khuất; độ võng đàn hồi hoặc độ lún của gỗ chống ≤ 1/1000 nhịp tự do của kết cấu. Với $[f] = l/400$: $l \\le \\sqrt[3]{\\dfrac{128EI}{400\\,q^{tc}}}$.'
              },
              {
                type: 'note',
                html: 'File giải đề (đề 2) lấy R = 75 cm, hệ số vượt tải áp lực ngang 1,1 và nhân tải động với 0,9. Web tính lại theo TCVN 4453: R = 0,7 m, hệ số 1,3 cho áp lực ngang và tải động, cộng trực tiếp các tải trọng tiêu chuẩn.'
              },
              {
                type: 'mistake',
                title: 'Lỗi thường gặp',
                items: [
                  'Dùng tải tính toán q^tt để kiểm tra độ võng (phải dùng q^tc).',
                  'Lẫn đơn vị: q phải đổi về kG/cm khi l, δ tính bằng cm và E, [σ] tính bằng kG/cm².',
                  'Lấy H lớn hơn R khi tính áp lực ngang P = γH.',
                  'Chọn sai tải trọng động: thùng > 0,8 m³ là 600 daN/m², bơm/ống vòi voi là 400 daN/m².',
                  'Lấy tải người 250 daN/m² khi tính nẹp (150) hay cột chống (100).'
                ]
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c8-f1', front: 'Số lần luân chuyển ván khuôn gỗ, thép?', back: 'Gỗ 5 – 7 lần; thép 50 – 200 lần; nhựa khoảng 100 lần.', source: 'Slide Ch8 tr.3, 6' },
      { id: 'c8-f2', front: 'Độ cao dựng ván khuôn dùng giá đỡ hay sàn thao tác?', back: '< 6 m dùng giá đỡ; > 6 m phải dùng sàn thao tác.', source: 'Slide Ch8 tr.3' },
      { id: 'c8-f3', front: 'Ván khuôn cố định làm bằng gì, dày bao nhiêu?', back: 'Chủ yếu gỗ ván dày 2,5 – 4 cm; tốn gỗ, luân chuyển kém.', source: 'Slide Ch8 tr.8' },
      { id: 'c8-f4', front: 'Ván khuôn leo, trượt dùng cho công trình nào?', back: 'Công trình cao, tiết diện không đổi: xilô, lõi, vách nhà cao tầng.', source: 'Slide Ch8 tr.10' },
      { id: 'c8-f5', front: 'Kích thước cột chống và bản đệm?', back: 'Cột chống 8×8, 10×10, 12×12 cm, dài 3 – 4,5 m. Bản đệm 10×10 hoặc 15×15 cm, dày 1 – 2 cm; nêm + bản đệm cao ~10 – 15 cm.', source: 'Slide Ch8 tr.15' },
      { id: 'c8-f6', front: 'Ván khuôn móng đơn giật cấp: chiều cao tấm, khoảng cách nẹp?', back: 'Cao hơn bậc móng khoảng 5 cm; nẹp cách ~15 – 25 cm.', source: 'Slide Ch8 tr.18' },
      { id: 'c8-f7', front: 'Sơ đồ tính ván khuôn móng, cột, sàn, đáy dầm, thành dầm?', back: 'Dầm liên tục gối lên: nẹp (móng, thành dầm), gông (cột), xà gồ (ván sàn), cột chống (đáy dầm, xà gồ).', source: 'Slide Ch8 tr.22, 32, 42, 43' },
      { id: 'c8-f8', front: 'Ván khuôn cột: cửa đổ BT và cửa vệ sinh đặt ở đâu?', back: 'Ở phía cạnh lớn hơn; cửa vệ sinh ở chân cột.', source: 'Slide Ch8 tr.24' },
      { id: 'c8-f9', front: 'Nguyên lý tháo dỡ ván khuôn?', back: 'Lắp trước tháo sau, lắp sau tháo trước.', source: 'Slide Ch8 tr.31' },
      { id: 'c8-f10', front: 'Cường độ BT để tháo ván không chịu lực?', back: 'TCVN 4453: trên 50 N/cm². (Slide ghi 50 kG/cm², khoảng 2 ngày.)', source: 'TCVN 4453 mục 3.6.2; Slide Ch8 tr.49' },
      { id: 'c8-f11', front: 'Bảng 3 TCVN 4453: tháo ván chịu lực?', back: 'Khẩu độ < 2 m: 50%R₂₈, 7 ngày (≥ 80 N/cm²); 2 – 8 m: 70%, 10 ngày; > 8 m: 90%, 23 ngày.', source: 'TCVN 4453 Bảng 3' },
      { id: 'c8-f12', front: 'Cột chống “an toàn” khi tháo ván sàn nhà nhiều tầng?', back: 'Giữ lại cách nhau 3 m dưới các dầm có nhịp lớn hơn 4 m (ở tấm sàn dưới nữa); tấm sàn kề dưới giữ toàn bộ.', source: 'TCVN 4453 mục 3.6.5' },
      { id: 'c8-f13', front: 'Độ vồng thi công cốp pha dầm, vòm?', back: 'Khẩu độ > 4 m: $f = 3L/1000$ (L tính bằng m).', source: 'TCVN 4453 mục 3.3.2' },
      { id: 'c8-f14', front: 'Gồ ghề cho phép giữa các tấm ghép?', back: '≤ 3 mm (Bảng 1).', source: 'TCVN 4453 Bảng 1' },
      { id: 'c8-f15', front: 'Tải người và dụng cụ thi công (A.1.1d)?', back: 'Cốp pha sàn, vòm 250; nẹp gia cường 150; cột chống 100 daN/m². Tải tập trung kiểm tra: người 130 daN, xe cải tiến 350 daN.', source: 'TCVN 4453 Phụ lục A.1.1' },
      { id: 'c8-f16', front: 'Tải trọng động khi đổ BT (Bảng A.2)?', back: 'Máy, ống vòi voi, đường ống bơm: 400. Thùng < 0,2 m³: 200; 0,2 – 0,8 m³: 400; > 0,8 m³: 600 daN/m².', source: 'TCVN 4453 Bảng A.2' },
      { id: 'c8-f17', front: 'Hệ số vượt tải Bảng A.3?', back: 'Cốp pha 1,1; BT và cốt thép 1,2; người, đầm, áp lực ngang, chấn động khi đổ 1,3.', source: 'TCVN 4453 Bảng A.3' },
      { id: 'c8-f18', front: 'Độ võng cho phép của cốp pha?', back: 'Mặt lộ ra ngoài l/400; mặt bị che khuất l/250; gỗ chống ≤ 1/1000 nhịp tự do kết cấu.', source: 'TCVN 4453 Phụ lục A.3' },
      { id: 'c8-f19', front: 'Áp lực ngang BT mới đổ khi đầm dùi?', back: '$P = \\gamma H$ với $H \\le R$, R = 0,7 m; γ = 2500 daN/m³.', source: 'TCVN 4453 Bảng A.1' },
      { id: 'c8-f20', front: 'Hệ số an toàn chống lật của cốp pha?', back: 'Không nhỏ hơn 1,25 (gió hệ số 1,2; tải chống lật 0,8).', source: 'TCVN 4453 Phụ lục A.4' }
    ]
  },
/* ===================================================================
     CHƯƠNG 9. CÔNG TÁC CỐT THÉP
     Nguồn: Slide KTTC1 Ch9; TCVN 4453:1995 mục 4
     =================================================================== */
  {
    id: 'c9',
    number: 9,
    title: 'Công tác cốt thép',
    source: 'Slide KTTC1 Ch9; TCVN 4453:1995 mục 4',
    summary: 'Đặc điểm và phân loại cốt thép; gia cường nguội (kéo, dập, chuốt); gia công thủ công và cơ giới (nắn, cạo rỉ, đo, cắt, uốn); nối buộc, nối hàn, nối ống ren, dập ép ống; lắp dựng và nghiệm thu cốt thép theo TCVN 4453.',
    lessons: [
      {
        id: 'c9.1',
        title: '9.1. Đặc điểm và phân loại cốt thép',
        sections: [
          {
            id: 'c9.1.1',
            title: 'Đặc điểm công nghệ và phân loại',
            source: 'Slide Ch9 tr.2 – 4; TCVN 4453 mục 4.1',
            blocks: [
              {
                type: 'process',
                title: 'Dây chuyền công nghệ cốt thép (một trong ba dây chuyền của công tác BTCT)',
                steps: [
                  { title: 'Nắn thẳng', text: 'Nắn thẳng thép cuộn, thép thanh.' },
                  { title: 'Gia cường', text: 'Gia cường nguội khi cần tăng cường độ.' },
                  { title: 'Đo và cắt', text: 'Đo lấy mốc, cắt theo chiều dài tính toán.' },
                  { title: 'Uốn', text: 'Uốn theo hình dạng thiết kế.' },
                  { title: 'Lắp đặt', text: 'Lắp dựng vào ván khuôn.' },
                  { title: 'Nghiệm thu', text: 'Kiểm tra và nghiệm thu trước khi đổ BT.' }
                ]
              },
              {
                type: 'compare',
                title: 'Phân loại cốt thép',
                head: ['Tiêu chí', 'Các loại'],
                rows: [
                  ['Hình dáng bên ngoài', 'Thép cuộn sợi tròn trơn (nhóm AI); thép thanh tròn có gờ (nhóm AII, AIII)'],
                  ['Cách chế tạo', 'Thép thanh cán nóng; thép sợi kéo nguội'],
                  ['Cường độ chịu lực', 'Nhóm AI, AII, AIII; thép dự ứng lực (cường độ cao)'],
                  ['Chức năng trong kết cấu', 'Thép chịu lực; thép cấu tạo']
                ]
              },
              {
                type: 'concept',
                title: 'Yêu cầu chung theo TCVN 4453 (mục 4.1)',
                html: '<ul><li>Cốt thép phù hợp thiết kế và TCVN 5574, TCVN 1651; thép nhập khẩu có chứng chỉ và lấy mẫu thử kéo, thử uốn.</li><li>Không nên dùng trong cùng công trình nhiều loại thép hình dáng, kích thước như nhau nhưng tính chất cơ lý khác nhau.</li><li>Trước khi gia công và trước khi đổ BT: bề mặt sạch, không bùn đất, dầu mỡ, vẩy sắt, gỉ; thanh bị bẹp, giảm tiết diện không quá <b>2% đường kính</b> (vượt thì dùng theo tiết diện thực còn lại); cốt thép được kéo, uốn, nắn thẳng.</li></ul>'
              }
            ]
          }
        ]
      },
      {
        id: 'c9.2',
        title: '9.2. Gia cường nguội cốt thép',
        sections: [
          {
            id: 'c9.2.1',
            title: 'Nguyên lý và ba phương pháp gia cường nguội',
            source: 'Slide Ch9 tr.5 – 12',
            blocks: [
              {
                type: 'concept',
                title: 'Khái niệm và nguyên lý',
                html: '<p>Gia cường nguội: tác động cơ học, không dùng nhiệt, làm cốt thép tăng cường độ chịu lực. Trên biểu đồ kéo thép có giai đoạn đàn hồi (OA) và biến dạng dẻo (AB, CD): cho thanh thép chịu tải vượt quá giới hạn chảy để thu được thanh thép mới có giới hạn đàn hồi tăng lên.</p>'
              },
              {
                type: 'compare',
                title: 'So sánh ba phương pháp gia cường nguội',
                head: ['Tiêu chí', 'Kéo nguội', 'Dập nguội', 'Chuốt nguội'],
                rows: [
                  ['Cách làm', 'Gây biến dạng do kéo', 'Máy dập cách quãng từ 2 mặt hay 4 mặt', 'Kéo nguội thanh thép qua lỗ chuốt'],
                  ['Áp dụng', 'Thép đường kính nhỏ hơn 22 mm', 'Thường cho thép AI (φ ≥ 25 mm)', 'Thép AI, AII đường kính nhỏ hơn 10 mm'],
                  ['Biến dạng', 'Δl = 3 – 8%', 'δ = 10 – 14% ⇒ Δl = 4 – 7%', 'ΔF = 10 – 20% ⇒ Δl = 20 – 30%'],
                  ['Hiệu quả', 'Cường độ tăng 20 – 30%', 'Cường độ tăng khoảng 25%; độ dính bám tăng 1,7 – 2,4 lần', 'Thể hiện qua thay đổi tiết diện']
                ]
              },
              {
                type: 'formula',
                title: 'Độ dãn dài tương đối khi kéo nguội',
                tex: '\\Delta l = \\frac{l_1 - l_0}{l_1}\\,100\\%',
                symbols: [
                  ['l_0', 'Chiều dài thanh thép trước khi kéo', 'm'],
                  ['l_1', 'Chiều dài thanh thép sau khi kéo', 'm']
                ],
                html: 'Ghi theo đúng slide (mẫu số là $l_1$).'
              },
              {
                type: 'formula',
                title: 'Hệ số biến dạng do dập nguội',
                tex: '\\delta = \\frac{\\phi - d}{\\phi}\\,100\\%',
                symbols: [
                  ['\\phi', 'Đường kính thép trước khi dập', 'mm'],
                  ['d', 'Đường kính thép tại vị trí dập', 'mm']
                ]
              },
              {
                type: 'formula',
                title: 'Thay đổi tiết diện khi chuốt nguội',
                tex: '\\Delta F = \\frac{F_0 - F}{F_0}\\,100\\%',
                symbols: [
                  ['F_0', 'Diện tích tiết diện thanh thép trước khi chuốt', 'mm²'],
                  ['F', 'Diện tích tiết diện sau khi chuốt', 'mm²']
                ]
              },
              {
                type: 'note',
                html: 'TCVN 4453 mục 4.5: dùng cốt thép xử lý nguội thay thế cốt thép cán nóng nhất thiết phải được cơ quan thiết kế và chủ đầu tư đồng ý.'
              }
            ]
          }
        ]
      },
      {
        id: 'c9.3',
        title: '9.3. Gia công cốt thép',
        sections: [
          {
            id: 'c9.3.1',
            title: 'Gia công thủ công và cơ giới',
            source: 'Slide Ch9 tr.13 – 19; TCVN 4453 mục 4.2, Bảng 4',
            blocks: [
              {
                type: 'process',
                title: 'Gia công thủ công',
                steps: [
                  { title: 'Nắn thẳng', text: 'Thép cuộn (≤ 10 mm) dùng tời điện hay tời tay. Thép > 10 mm (dài 11,7 m, gập đôi) dùng sức người bẻ thẳng tương đối rồi dùng vam hay búa sửa thẳng.' },
                  { title: 'Cạo rỉ', text: 'Trước khi gia công, lắp đặt hay đổ BT phải cạo rỉ: bàn chải sắt hoặc tuốt thép trong cát.' },
                  { title: 'Đo lấy mốc', text: 'Đánh dấu bằng phấn trắng hoặc sơn trước khi cắt, uốn; thanh phải uốn thì tính độ dãn dài khi uốn.' },
                  { title: 'Cắt', text: '≤ 8 mm dùng kéo; ≤ 18 mm dùng đục và búa; > 18 mm dùng máy cắt, máy hàn hoặc cưa. Cắt hàng loạt lấy cữ trên bàn cắt hoặc dùng một thanh chuẩn từ đầu đến cuối để tránh sai số cộng dồn.' },
                  { title: 'Uốn', text: 'Thép < 8 mm uốn bằng vam; thép ≥ 8 mm dùng bàn uốn kết hợp vam.' }
                ]
              },
              {
                type: 'table',
                title: 'Độ dãn dài của thép khi uốn',
                head: ['Góc uốn', 'Độ dãn dài'],
                rows: [
                  ['45°', '0,5d'],
                  ['90°', '1d'],
                  ['180°', '1,5d']
                ]
              },
              {
                type: 'formula',
                title: 'Chiều dài cắt thanh thép có uốn (vận dụng)',
                tex: 'L_{\\text{cắt}} = \\sum l_i - d\\,(0{,}5\\,n_{45} + 1\\,n_{90} + 1{,}5\\,n_{180})',
                symbols: [
                  ['\\sum l_i', 'Tổng chiều dài các đoạn theo hình dạng thiết kế', 'mm'],
                  ['d', 'Đường kính cốt thép', 'mm'],
                  ['n_{45}, n_{90}, n_{180}', 'Số chỗ uốn 45°, 90°, 180°', '–']
                ],
                html: 'Slide chỉ nêu độ dãn dài khi uốn và yêu cầu phải tính đến khi đo lấy mốc; công thức trên là cách vận dụng trực tiếp.'
              },
              {
                type: 'concept',
                title: 'Gia công cơ giới',
                html: '<p>Áp dụng khi khối lượng lớn hoặc trong nhà máy BTCT chế tạo sẵn: thanh thép được nắn thẳng, cạo rỉ, đo và cắt nhờ một máy tự động. Máy uốn thép: các thanh cần uốn tạo thành lưới đặt trên bệ máy, chỉnh kích uốn và kích giữ để uốn.</p><p>TCVN 4453 mục 4.2.1: cắt và uốn cốt thép <b>chỉ được thực hiện bằng phương pháp cơ học</b>.</p>'
              },
              {
                type: 'table',
                title: 'TCVN 4453 Bảng 4. Sai lệch cho phép của cốt thép đã gia công',
                head: ['Sai lệch', 'Mức cho phép (mm)'],
                rows: [
                  ['Chiều dài cốt thép chịu lực: mỗi mét dài / toàn bộ chiều dài', '5 / 20'],
                  ['Vị trí điểm uốn', '20'],
                  ['Chiều dài cốt thép trong BT khối lớn: < 10 m / > 10 m', '+d / +(d + 0,2a)'],
                  ['Góc uốn của cốt thép', '3°'],
                  ['Kích thước móc uốn', '+a']
                ]
              },
              {
                type: 'note',
                html: 'Kiểm tra theo lô 100 thanh cùng loại đã cắt uốn, mỗi lô lấy 5 thanh bất kỳ. d: đường kính cốt thép; a: chiều dày lớp BT bảo vệ.'
              }
            ]
          }
        ]
      },
      {
        id: 'c9.4',
        title: '9.4. Nối cốt thép',
        sections: [
          {
            id: 'c9.4.1',
            title: 'Nối buộc',
            source: 'Slide Ch9 tr.20 – 21; TCVN 4453 mục 4.4, Bảng 7',
            blocks: [
              {
                type: 'concept',
                title: 'Phương pháp và phạm vi áp dụng',
                html: '<ul><li>Chồng 2 thanh lên nhau theo chiều dài yêu cầu, dùng dây thép mềm 1 mm buộc ít nhất 3 điểm (giữa và hai đầu). Mối nối cần bảo dưỡng, giữ không bị rung động.</li><li>Slide: áp dụng thép ≤ 16 mm; mối nối buộc phải chờ BT đạt cường độ mới chịu lực ⇒ dùng phổ biến cho kết cấu nằm ngang (dầm, sàn, móng…).</li></ul>'
              },
              {
                type: 'concept',
                title: 'Yêu cầu kỹ thuật (TCVN 4.4)',
                html: '<ul><li>Không nối ở vị trí chịu lực lớn và chỗ uốn cong.</li><li>Trên một mặt cắt ngang không nối quá <b>25%</b> diện tích cốt thép chịu lực với thép tròn trơn và không quá <b>50%</b> với thép có gờ.</li><li>Chiều dài nối buộc cốt thép chịu lực trong khung và lưới không nhỏ hơn <b>250 mm</b> (chịu kéo) và <b>200 mm</b> (chịu nén); các kết cấu khác không nhỏ hơn trị số Bảng 7.</li><li>Vùng chịu kéo: thép tròn trơn phải uốn móc; thép có gờ không uốn móc.</li></ul>'
              },
              {
                type: 'table',
                title: 'TCVN 4453 Bảng 7. Chiều dài nối buộc cốt thép',
                head: ['Loại cốt thép', 'Kéo – dầm hoặc tường', 'Kéo – kết cấu khác', 'Nén – đầu có móc', 'Nén – đầu không móc'],
                rows: [
                  ['Thép trơn cán nóng', '40d', '30d', '20d', '30d'],
                  ['Thép có gờ cán nóng', '40d', '30d', '–', '20d'],
                  ['Thép kéo nguội', '45d', '35d', '20d', '30d']
                ]
              },
              {
                type: 'note',
                html: 'Slide ghi thép có gờ, vùng nén có móc là 20d; TCVN để trống vì thép có gờ không uốn móc. Web theo TCVN. Slide giới hạn nối buộc cho thép ≤ 16 mm, TCVN không ghi giới hạn này.'
              }
            ]
          },
          {
            id: 'c9.4.2',
            title: 'Nối hàn',
            source: 'Slide Ch9 tr.22 – 28; TCVN 4453 mục 4.3',
            blocks: [
              {
                type: 'concept',
                title: 'Đặc điểm và nguyên lý chung',
                html: '<p>Mối hàn chịu lực ngay sau khi nối; phổ biến; bắt buộc với cốt thép đường kính &gt; 16 mm. Nguyên lý: biến điện năng thành nhiệt năng.</p>'
              },
              {
                type: 'formula',
                title: 'Nhiệt năng của dòng điện khi hàn',
                tex: 'Q = 3{,}61\\cdot I^2\\cdot R\\cdot t\\ (\\text{J})',
                symbols: [
                  ['I', 'Cường độ dòng điện', 'A'],
                  ['R', 'Điện trở tại mối hàn', 'Ω'],
                  ['t', 'Thời gian hàn', 'h']
                ],
                html: 'Ghi đúng theo slide (t tính bằng giờ).'
              },
              {
                type: 'compare',
                title: 'So sánh ba phương pháp hàn',
                head: ['Tiêu chí', 'Hàn tiếp điểm', 'Hàn đối đầu', 'Hàn hồ quang'],
                rows: [
                  ['Điện áp hạ từ 380 V xuống', '3 – 9 V', '1,2 – 9 V', '40 – 60 V'],
                  ['Nguyên lý', 'Hai thanh tiếp xúc kẹp giữa 2 cực, nung đỏ rồi ép mạnh 2 cực', 'Đầu 2 thanh có điện trở lớn bị đốt đỏ, ép với áp lực 200 – 600 kg/cm²', 'Que hàn tạo tia hồ quang đốt cháy que, lấp chỗ trống; 2 thanh cách nhau 2 – 4 mm, que cách vị trí hàn 2 – 4 mm'],
                  ['Chế độ', 'Hàn cứng (thép mềm, I < 300·10⁶ A/m², t = 0,01 – 0,5 s); hàn mềm (thép cứng, I < 160·10⁶ A/m², t = 0,5 – 4 s)', 'Liên tục (~800 A/cm², thép AI); không liên tục (~250 – 700 A/cm², thép AII, AIII)', '–'],
                  ['Áp dụng (slide)', 'Hàn lưới, khung thép đường kính ≤ 10 mm', 'Chỉ hàn thanh chịu nén có φ ≥ 12 mm', 'Các kiểu mối hàn: đối đầu, chắp chéo, ốp sắt tròn (d = 0,75D), ốp sắt góc'],
                  ['TCVN 4453', 'Khung, lưới thép kéo nguội < 10 mm, cán nóng < 12 mm (4.3.3)', 'Máy tự động, bán tự động theo TCXD 72:1977 (4.3.2)', 'Nối dài thép cán nóng > 8 mm; chi tiết đặt sẵn, liên kết lắp ghép (4.3.5)']
                ]
              },
              {
                type: 'concept',
                title: 'Quy định hàn theo TCVN 4453',
                html: '<ul><li>Hàn điểm khung, lưới khi thiết kế không chỉ dẫn: thép tròn trơn hàn tất cả các điểm giao; thép có gờ hàn tất cả điểm giao ở hai hàng chu vi ngoài, ở giữa cách một hàn một xen kẽ; khung cốt thép dầm hàn tất cả các điểm giao.</li><li>Mối hàn: bề mặt nhẵn, không cháy, không đứt quãng, không thu hẹp cục bộ, không bọt; đủ chiều dài, chiều cao đường hàn.</li><li>Kiểm tra theo lô 100 mối hàn (hoặc 100 khung, lưới): lấy 5% nhưng không ít hơn 5 mẫu kiểm tra kích thước, 3 mẫu thử kéo, 3 mẫu thử uốn.</li></ul>'
              }
            ]
          },
          {
            id: 'c9.4.3',
            title: 'Nối bằng ống ren và dập ép ống',
            source: 'Slide Ch9 tr.29 – 38',
            blocks: [
              {
                type: 'compare',
                title: 'Nối ống ren và dập ép ống',
                head: ['Tiêu chí', 'Ống ren (TCVN 8163:2009)', 'Dập ép ống (TCVN 9390:2012)'],
                rows: [
                  ['Nguyên lý', 'Khớp nối thép hợp kim cường độ rất cao có ren trong khớp ren ngoài đầu thanh thép (tạo ren bằng máy thủy lực); một đầu vặn vào ống, đầu kia bọc bảo vệ', 'Hai thanh đối đầu luồn vào ống thép; dập thủy lực ép biến dạng ống ôm chặt thanh thép, dập bẹp nhiều đoạn tạo ma sát'],
                  ['Ưu điểm', 'Bền (ren lặn); nối được 2 thanh cùng hoặc khác đường kính; đơn giản, nhanh, chất lượng cao', 'Thép làm việc đồng tâm; dễ đổ BT do giảm số thanh trên mặt cắt; chất lượng ổn định, tin cậy, dễ kiểm tra; tiết kiệm thép'],
                  ['Nhược điểm', 'Yêu cầu kỹ thuật cao; tạo ren bằng tiện làm giảm tiết diện nên chỉ dùng ở vị trí nội lực nhỏ', 'Thép ống cần tính cơ lý đặc biệt; yêu cầu tay nghề; giá thành cao'],
                  ['Phân loại', 'Các cách nối loại A, B, C', '–']
                ]
              },
              {
                type: 'compare',
                title: 'So sánh 4 phương pháp nối cốt thép',
                head: ['Phương pháp', 'Chịu lực', 'Phạm vi'],
                rows: [
                  ['Nối buộc', 'Chờ BT đạt cường độ', 'Thép ≤ 16 mm (slide), kết cấu nằm ngang; hạn chế 25% / 50% trên mặt cắt'],
                  ['Nối hàn', 'Ngay sau khi nối', 'Bắt buộc với thép > 16 mm'],
                  ['Ống ren', 'Ngay sau khi nối', 'Nối 2 thanh cùng hoặc khác đường kính; cần kỹ thuật cao'],
                  ['Dập ép ống', 'Ngay sau khi nối', 'Công trình đòi hỏi chất lượng mối nối cao']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c9.5',
        title: '9.5. Lắp dựng và nghiệm thu cốt thép',
        sections: [
          {
            id: 'c9.5.1',
            title: 'Yêu cầu lắp dựng và phương pháp đặt cốt thép',
            source: 'Slide Ch9 tr.39 – 42; TCVN 4453 mục 4.6',
            blocks: [
              {
                type: 'concept',
                title: 'Yêu cầu kỹ thuật chung',
                html: '<ul><li>Bộ phận lắp trước không ảnh hưởng bộ phận lắp sau.</li><li>Cốt thép giữ ổn định vị trí trong ván khuôn suốt quá trình đổ BT.</li><li>Đúng chủng loại (trường hợp đặc biệt quy đổi diện tích), kích thước, hình dáng, khoảng cách, số thanh, vị trí; đảm bảo chiều dày lớp bảo vệ.</li><li>Số mối buộc hay hàn đính không nhỏ hơn <b>50%</b> số điểm giao nhau, xen kẽ; góc đai giao thép chịu lực buộc hoặc hàn <b>100%</b>.</li><li>Lưới thép: điểm giao theo chu vi buộc (hàn) hết, bên trong cách một.</li><li>Giữ khoảng cách giữa các lớp thép bằng thanh chống định vị hàn điểm.</li><li>Con kê: không lớn hơn <b>1 m một điểm kê</b>, dày bằng lớp BT bảo vệ, vật liệu không ăn mòn thép; sai lệch chiều dày lớp bảo vệ ≤ 3 mm (a &lt; 15 mm) và ≤ 5 mm (a &gt; 15 mm).</li></ul>'
              },
              {
                type: 'compare',
                title: 'Ba phương pháp đặt cốt thép',
                head: ['Phương pháp', 'Cách thực hiện', 'Đặc điểm', 'Áp dụng'],
                rows: [
                  ['Đặt từng thanh', 'Đưa từng thanh vào khuôn', 'Lượng lao động lớn', 'Móng, sàn, dầm hoặc cột'],
                  ['Đặt từng phần', 'Buộc thành từng bộ phận rồi đưa vào khuôn, liên kết lại', 'Giảm lao động nhưng khó cẩu', 'Móng, vách (gia công lưới trước), sàn'],
                  ['Đặt toàn bộ', 'Gia công khung, lưới cho cả cấu kiện rồi cẩu lắp vào ván khuôn', 'Lắp nhanh, giảm tối đa công nhân; cần phương tiện cẩu lắp', 'Cột, dầm, sàn']
                ]
              },
              {
                type: 'table',
                title: 'TCVN 4453 Bảng 9 (trích). Sai lệch cho phép cốt thép đã lắp dựng (mm)',
                head: ['Sai lệch', 'Mức cho phép'],
                rows: [
                  ['Khoảng cách thanh chịu lực: khối lớn / cột, dầm, vòm / bản, tường, móng', '30 / 10 / 20'],
                  ['Khoảng cách cốt đai của dầm, cột, khung, dàn', '10'],
                  ['Chiều dày lớp bảo vệ cục bộ: móng / cột, dầm, vòm / tường, bản dày > 100 mm', '20 / 10 / 5'],
                  ['Khoảng cách thanh phân bố trong một hàng: bản, tường, móng / khối lớn', '25 / 40'],
                  ['Vị trí cốt đai so với phương đứng hoặc ngang', '10']
                ]
              }
            ]
          },
          {
            id: 'c9.5.2',
            title: 'Nghiệm thu cốt thép',
            source: 'Slide Ch9 tr.43; TCVN 4453 mục 4.7',
            blocks: [
              {
                type: 'concept',
                title: 'Nội dung nghiệm thu',
                html: '<ul><li>Chủng loại thép; số lượng, kích thước; vệ sinh cốt thép.</li><li>Con kê: kích thước, vật liệu, mật độ (&lt; 1 m/1 con kê).</li><li>Độ ổn định của cốt thép trong ván khuôn.</li><li>Hồ sơ: bản vẽ ghi đầy đủ thay đổi cốt thép so với thiết kế kèm quyết định thay đổi; kết quả kiểm tra mẫu thép, mối hàn, chất lượng gia công; biên bản nghiệm thu kỹ thuật trong gia công và lắp dựng; nhật ký công trình.</li></ul><p>TCVN 4.5: mọi thay đổi cốt thép phải được thiết kế đồng ý.</p>'
              },
              {
                type: 'exam',
                html: 'Hay hỏi: kéo nguội <b>d &lt; 22 mm, Δl 3 – 8%, +20 – 30%</b>; dập nguội <b>+25%, dính bám ×1,7 – 2,4</b>; chuốt <b>d &lt; 10 mm</b>; dãn khi uốn <b>0,5d / 1d / 1,5d</b>; cắt <b>≤ 8 kéo, ≤ 18 đục, &gt; 18 máy</b>; nối buộc <b>25% trơn / 50% gờ, 250 / 200 mm, Bảng 7</b>; hàn bắt buộc <b>&gt; 16 mm</b>; buộc giao điểm <b>≥ 50%</b>, góc đai <b>100%</b>; con kê <b>≤ 1 m</b>.'
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c9-f1', front: 'Các công đoạn dây chuyền cốt thép?', back: 'Nắn thẳng → gia cường → đo và cắt → uốn → lắp đặt → nghiệm thu.', source: 'Slide Ch9 tr.2' },
      { id: 'c9-f2', front: 'Kéo nguội: phạm vi và hiệu quả?', back: 'Thép d < 22 mm; Δl = 3 – 8%; cường độ tăng 20 – 30%.', source: 'Slide Ch9 tr.8' },
      { id: 'c9-f3', front: 'Dập nguội: thông số và hiệu quả?', back: 'δ = 10 – 14%, Δl = 4 – 7%; cường độ +25%; dính bám tăng 1,7 – 2,4 lần; thường cho thép AI.', source: 'Slide Ch9 tr.10' },
      { id: 'c9-f4', front: 'Chuốt nguội: phạm vi và thông số?', back: 'Thép AI, AII d < 10 mm; ΔF = 10 – 20% thì Δl = 20 – 30%.', source: 'Slide Ch9 tr.11' },
      { id: 'c9-f5', front: 'Độ dãn dài khi uốn 45°, 90°, 180°?', back: '0,5d; 1d; 1,5d.', source: 'Slide Ch9 tr.15' },
      { id: 'c9-f6', front: 'Dụng cụ cắt thép theo đường kính?', back: '≤ 8 mm: kéo; ≤ 18 mm: đục và búa; > 18 mm: máy cắt, máy hàn hoặc cưa.', source: 'Slide Ch9 tr.16' },
      { id: 'c9-f7', front: 'Nắn thẳng thép cuộn và thép thanh?', back: 'Thép cuộn ≤ 10 mm: tời điện/tời tay. Thép > 10 mm (11,7 m, gập đôi): bẻ thẳng rồi sửa bằng vam, búa.', source: 'Slide Ch9 tr.13' },
      { id: 'c9-f8', front: 'Tỷ lệ nối buộc tối đa trên một mặt cắt?', back: '25% diện tích thép chịu lực với thép tròn trơn; 50% với thép có gờ.', source: 'TCVN 4453 mục 4.4.1' },
      { id: 'c9-f9', front: 'Chiều dài nối buộc tối thiểu trong khung, lưới?', back: '≥ 250 mm (chịu kéo); ≥ 200 mm (chịu nén); kết cấu khác theo Bảng 7.', source: 'TCVN 4453 mục 4.4.2' },
      { id: 'c9-f10', front: 'Bảng 7: thép có gờ cán nóng nối buộc bao nhiêu d?', back: 'Kéo: dầm/tường 40d, kết cấu khác 30d; nén (không móc) 20d.', source: 'TCVN 4453 Bảng 7' },
      { id: 'c9-f11', front: 'Bảng 7: thép trơn cán nóng và thép kéo nguội?', back: 'Trơn: 40d / 30d / nén có móc 20d / không móc 30d. Kéo nguội: 45d / 35d / 20d / 30d.', source: 'TCVN 4453 Bảng 7' },
      { id: 'c9-f12', front: 'Dây buộc và số điểm buộc mối nối?', back: 'Dây thép mềm Ø1 mm; ít nhất 3 vị trí (giữa và hai đầu).', source: 'TCVN 4453 mục 4.4.2' },
      { id: 'c9-f13', front: 'Công thức nhiệt năng khi hàn?', back: '$Q = 3{,}61\\,I^2Rt$ (J); I: A; R: Ω; t: h (theo slide).', source: 'Slide Ch9 tr.22' },
      { id: 'c9-f14', front: 'Hàn tiếp điểm: điện áp, chế độ, phạm vi?', back: '380 V → 3 – 9 V; hàn cứng 0,01 – 0,5 s (thép mềm), hàn mềm 0,5 – 4 s (thép cứng); lưới, khung d ≤ 10 mm.', source: 'Slide Ch9 tr.23 – 24' },
      { id: 'c9-f15', front: 'Hàn đối đầu: áp lực ép và phạm vi?', back: 'Ép 200 – 600 kg/cm²; liên tục ~800 A/cm² (AI), không liên tục 250 – 700 A/cm² (AII, AIII); chỉ hàn thanh chịu nén φ ≥ 12 mm.', source: 'Slide Ch9 tr.25 – 26' },
      { id: 'c9-f16', front: 'Hàn hồ quang: điện áp, khe hở?', back: '380 V → 40 – 60 V; hai thanh cách nhau 2 – 4 mm, que cách vị trí hàn 2 – 4 mm.', source: 'Slide Ch9 tr.27' },
      { id: 'c9-f17', front: 'Tiêu chuẩn nối ống ren và dập ép ống?', back: 'Ống ren: TCVN 8163:2009. Dập ép ống: TCVN 9390:2012.', source: 'Slide Ch9 tr.29, 35' },
      { id: 'c9-f18', front: 'Liên kết khi lắp dựng cốt thép?', back: 'Buộc/hàn đính ≥ 50% điểm giao, xen kẽ; góc đai với thép chịu lực 100%.', source: 'TCVN 4453 mục 4.6.4' },
      { id: 'c9-f19', front: 'Con kê cốt thép?', back: 'Không lớn hơn 1 m một điểm kê; dày bằng lớp bảo vệ; sai lệch lớp bảo vệ ≤ 3 mm (a < 15 mm), ≤ 5 mm (a > 15 mm).', source: 'TCVN 4453 mục 4.6.3' },
      { id: 'c9-f20', front: 'Ba phương pháp đặt cốt thép?', back: 'Từng thanh (nhiều lao động); từng phần (khó cẩu); toàn bộ (nhanh, cần cẩu lắp).', source: 'Slide Ch9 tr.41 – 42' },
      { id: 'c9-f21', front: 'Giới hạn bẹp, giảm tiết diện thép?', back: 'Không vượt quá 2% đường kính; vượt thì dùng theo tiết diện thực còn lại.', source: 'TCVN 4453 mục 4.1.5' }
    ]
  },
/* ===================================================================
     CHƯƠNG 10. CÔNG TÁC BÊ TÔNG
     Nguồn: Slide KTTC1 Ch10; TCVN 4453:1995 mục 6
     =================================================================== */
  {
    id: 'c10',
    number: 10,
    title: 'Công tác bê tông',
    source: 'Slide KTTC1 Ch10; TCVN 4453:1995 mục 6',
    summary: 'Yêu cầu vữa bê tông và thành phần mẻ trộn; trộn thủ công, cơ giới và năng suất máy trộn; vận chuyển ngang, đứng, cần trục, bơm; nguyên tắc đổ và sơ đồ đổ liên tục; mạch ngừng; đầm bê tông và năng suất đầm; bảo dưỡng; khuyết tật và cách sửa.',
    lessons: [
      {
        id: 'c10.1',
        title: '10.1. Khái niệm và yêu cầu vữa bê tông',
        sections: [
          {
            id: 'c10.1.1',
            title: 'Công tác bê tông, yêu cầu vữa và thành phần mẻ trộn',
            source: 'Slide Ch10 tr.2 – 4; TCVN 4453 mục 6.1, Bảng 11',
            blocks: [
              {
                type: 'process',
                title: 'Các công đoạn công tác bê tông toàn khối',
                steps: [
                  { title: 'Chuẩn bị vật liệu', text: 'Xi măng, cát, đá (sỏi) và nước.' },
                  { title: 'Cấp phối', text: 'Xác định thành phần cấp phối cho từng mác BT (do thiết kế quy định), quy đổi ra cấp phối mẻ trộn.' },
                  { title: 'Trộn', text: 'Thủ công hay bằng máy tùy khối lượng và yêu cầu kỹ thuật.' },
                  { title: 'Vận chuyển', text: 'Từ nơi trộn đến nơi đổ theo phương ngang và phương đứng.' },
                  { title: 'Đổ, san, đầm', text: 'Đổ BT vào khuôn, san rải và đầm.' },
                  { title: 'Bảo dưỡng', text: 'Bảo dưỡng BT.' },
                  { title: 'Tháo ván khuôn', text: 'Tháo dỡ ván khuôn.' }
                ]
              },
              {
                type: 'concept',
                title: 'Yêu cầu chất lượng vữa BT và xác định mẻ trộn',
                html: '<ul><li>Vữa đều, đồng nhất, đúng thiết kế; đảm bảo yêu cầu thi công (độ sụt, độ chảy…); tỉ lệ N/X không đổi.</li><li>Trộn, vận chuyển, đổ và đầm trong thời gian ngắn nhất và phải nhỏ hơn thời gian ninh kết của xi măng.</li><li>Thí nghiệm vật liệu hiện trường để tìm khối lượng xi măng, cát, đá và thể tích nước trong 1 m³ BT; tùy công suất máy trộn xác định cấp phối một mẻ; cấp phối do cơ quan chuyên ngành có pháp nhân đảm nhận.</li><li>Trước khi trộn xác định độ ẩm cốt liệu, so với độ ẩm khi thí nghiệm để hiệu chỉnh lượng nước.</li></ul>'
              },
              {
                type: 'table',
                title: 'TCVN 4453 Bảng 11. Độ sụt hỗn hợp BT tại vị trí đổ (mm)',
                head: ['Loại kết cấu', 'Đầm máy', 'Đầm tay'],
                rows: [
                  ['Lớp lót dưới móng, nền nhà, nền đường', '0 – 10', '–'],
                  ['Mặt đường, đường băng, nền nhà, kết cấu khối lớn không hoặc ít cốt thép', '0 – 20', '20 – 40'],
                  ['Kết cấu khối lớn tiết diện lớn hoặc trung bình', '20 – 40', '40 – 60'],
                  ['BTCT mật độ thép dày, tường mỏng, phễu silô, cột, dầm, bản tiết diện bé, cốp pha di động', '50 – 80', '80 – 120'],
                  ['Kết cấu đổ bằng bê tông bơm', '120 – 200', '–']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c10.2',
        title: '10.2. Trộn bê tông',
        sections: [
          {
            id: 'c10.2.1',
            title: 'Trộn thủ công và trộn cơ giới',
            source: 'Slide Ch10 tr.5 – 9; TCVN 4453 mục 6.2, Bảng 13',
            blocks: [
              {
                type: 'compare',
                title: 'So sánh trộn thủ công và trộn cơ giới',
                head: ['Tiêu chí', 'Thủ công', 'Cơ giới'],
                rows: [
                  ['Áp dụng', 'Khối lượng nhỏ; BT không yêu cầu chất lượng cao (BT lót); nơi hẻo lánh, không có điện', 'Khối lượng lớn; yêu cầu chất lượng cao (TCVN 6.2.4: hỗn hợp BT cần trộn bằng máy, chỉ khi khối lượng ít mới trộn tay)'],
                  ['Chuẩn bị', 'Sân trộn tối thiểu 3×3 m, phẳng, không hút nước, dễ rửa, có mái che; xẻng, cào, xô, hộc đong', 'Máy thùng lật nghiêng (100 – 250 l); máy trộn đứng 1 hay 2 hệ bàn gạt (200 – 400 l); máy trộn liên tục hình trụ (450 – 4500 l)'],
                  ['Trình tự', 'Trộn cát + xi măng đều màu, cho đá, đảo đều, vừa đảo vừa cho nước; một cối không quá 15 – 20 phút', 'Chạy không tải 1 vòng (mẻ đầu đổ ít nước làm ướt cối); đổ 15 – 20% nước, rồi xi măng và cốt liệu cùng lúc, đổ dần liên tục nước còn lại; kinh nghiệm khoảng 20 vòng'],
                  ['Đánh giá', 'Chất lượng không cao, chậm, khó đều; muốn bằng trộn máy phải tốn thêm 15% xi măng', 'Cứ sau 2 giờ đổ toàn bộ cốt liệu lớn và nước của mẻ sau, quay khoảng 5 phút rồi cho xi măng, cát để tránh bám dính']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 13. Thời gian trộn tối thiểu một mẻ BT (phút)',
                head: ['Độ sụt', 'Máy < 500 l', '500 – 1000 l', '> 1000 l'],
                rows: [
                  ['< 10 mm (< 1 cm)', '2,0', '2,5', '3,0'],
                  ['10 – 50 mm (1 – 5 cm)', '1,5', '2,0', '2,5'],
                  ['> 50 mm (> 5 cm)', '1,0', '1,5', '2,0']
                ]
              }
            ]
          },
          {
            id: 'c10.2.2',
            title: 'Năng suất máy trộn',
            source: 'Slide Ch10 tr.10',
            blocks: [
              {
                type: 'formula',
                title: 'Năng suất máy trộn chu kỳ',
                tex: 'N = \\frac{V\\cdot n\\cdot K_1\\cdot K_2}{1000}\\ (\\text{m}^3/\\text{h}),\\qquad n = \\frac{3600}{T_{ck}},\\qquad T_{ck} = t_1 + t_2 + t_3 + t_4 + t_5',
                symbols: [
                  ['V', 'Thể tích hữu ích của máy trộn', 'lít'],
                  ['V_0', 'Dung tích hình học của thùng trộn', 'lít'],
                  ['K_1', 'Hệ số thành phẩm của BT', '–'],
                  ['K_2', 'Hệ số sử dụng máy trộn theo thời gian', '–'],
                  ['n', 'Số mẻ trộn trong một giờ', 'mẻ/h'],
                  ['T_{ck}', 'Thời gian một chu kỳ trộn', 's']
                ],
                html: 'File giải đề nêu thêm: V = 0,75V₀; K₁ = 0,67 – 0,72; K₂ = 0,9 – 0,95; t₁ … t₅ là thời gian trút cốt liệu, trộn, nghiêng thùng, trút vữa, quay thùng về (T_ck = 60 – 120 s). Slide không cho các trị số này nên bài tập cho sẵn trong đề.'
              }
            ]
          }
        ]
      },
      {
        id: 'c10.3',
        title: '10.3. Vận chuyển vữa bê tông',
        sections: [
          {
            id: 'c10.3.1',
            title: 'Yêu cầu chung và vận chuyển theo phương ngang',
            source: 'Slide Ch10 tr.11 – 15; TCVN 4453 mục 6.3, Bảng 14, 15',
            blocks: [
              {
                type: 'concept',
                title: 'Yêu cầu chung',
                html: '<ul><li>Vận chuyển đến điểm đổ ngay; nhân lực, phương tiện phù hợp khối lượng, tốc độ trộn, đổ và đầm; tránh phân tầng, chảy nước xi măng, mất nước do gió nắng.</li><li>Thời gian vận chuyển xác định theo thời tiết, loại xi măng, phụ gia (Bảng 14 khi không có thí nghiệm).</li><li>Thủ công chỉ áp dụng cự ly không quá <b>200 m</b> (TCVN 6.3.2); phân tầng thì trộn lại trước khi đổ.</li><li>Thùng treo chỉ chứa 90 – 95% dung tích.</li></ul>'
              },
              {
                type: 'table',
                title: 'Bảng 14. Thời gian lưu hỗn hợp BT không phụ gia',
                head: ['Nhiệt độ (°C)', 'Thời gian vận chuyển cho phép (phút)'],
                rows: [
                  ['> 30', '30'],
                  ['20 – 30', '45'],
                  ['10 – 20', '60'],
                  ['5 – 10', '90']
                ]
              },
              {
                type: 'compare',
                title: 'Phương tiện vận chuyển ngang',
                head: ['Phương tiện', 'Phạm vi, yêu cầu'],
                rows: [
                  ['Gánh', '10 – 15 m'],
                  ['Xe cút kít', '50 – 100 m, đường vận chuyển kín; đường phẳng, dốc vừa phải, có ván lót; đổ móng, dầm sàn làm cầu công tác (chiều cao đổ < 2,5 m)'],
                  ['Xe ba gác', 'Công trình nhỏ'],
                  ['Cơ giới nói chung', 'Quãng đường 0,5 – vài km; khối lượng lớn, yêu cầu chất lượng cao; thi công tập trung; mặt bằng chật; mùa mưa, tiến độ gấp'],
                  ['Xe ben', '1 – 15 km; lớp BT trong thùng ≥ 40 cm để tránh phân tầng; đổ qua phễu, máng'],
                  ['Ô tô có thùng trộn', 'Theo đường và khoảng cách vận chuyển: chở vữa khô hoặc ướt (giảm phân tầng)'],
                  ['Băng chuyền', 'Lượng lớn, không xa (vài chục m – 2 km); đổ trực tiếp vào kết cấu; tốc độ ≤ 1 m/s (TCVN); băng phẳng chỉ khi dài < 200 m']
                ]
              },
              {
                type: 'table',
                title: 'Bảng 15. Góc nghiêng giới hạn của băng chuyền',
                head: ['Độ sụt', 'Vận chuyển lên cao', 'Vận chuyển xuống thấp'],
                rows: [
                  ['< 4 cm', '15°', '12°'],
                  ['4 – 8 cm', '15°', '10°']
                ]
              }
            ]
          },
          {
            id: 'c10.3.2',
            title: 'Vận chuyển theo phương đứng',
            source: 'Slide Ch10 tr.16 – 31',
            blocks: [
              {
                type: 'compare',
                title: 'Các phương pháp vận chuyển đứng',
                head: ['Phương pháp', 'Phương tiện', 'Áp dụng'],
                rows: [
                  ['Thủ công', 'Ròng rọc (xô 20 – 40 l); giàn đội (2 – 4 người/bậc, bậc cao 1 – 1,5 m, rộng 0,9 – 1,5 m)', 'Khối lượng ít, H < 10 m (2 – 3 tầng), mặt bằng rộng; tốn nhân công, chậm; thích hợp ≤ 3 tầng'],
                  ['Thủ công kết hợp cơ giới', 'Vận thăng (thường N = 20 T/ca); cần trục thiếu nhi (thùng 0,15 – 0,3 m³, N = 30 T/ca)', 'Khối lượng không lớn, ≤ 4 tầng, mặt bằng chật; chọn theo khối lượng BT lớn nhất trong các phân đoạn, N ≥ V_max'],
                  ['Cần trục tháp', 'Thùng chuyên dùng 0,5 – 1 m³ hoặc xe cải tiến; thêm ống đổ ở đáy thùng khi đổ cấu kiện nhỏ', 'Công trình lớn, chiều dài lớn hơn nhiều chiều rộng'],
                  ['Cần trục tự hành', 'Thùng 0,15 – 1 m³', '≤ 5 tầng; mặt bằng hạn chế, di chuyển theo 1 bên'],
                  ['Bơm BT', 'Ống cứng thép Ø130 – 200 mm, đoạn 1,5 – 4 m; ống mềm cao su để rải', 'BT thương phẩm; ≤ 7 tầng bơm di động, > 7 tầng bơm cố định; bơm liên tục, không dừng quá 2 h']
                ]
              },
              {
                type: 'formula',
                title: 'Vị trí cần trục tháp',
                tex: 'b = b_2 + b_3;\\qquad b \\ge \\frac{A}{2} + H\\cot\\varphi + b_3',
                symbols: [
                  ['b', 'Khoảng cách từ trục quay mâm cần trục đến mép ngoài công trình (đối trọng dưới)', 'm'],
                  ['b_2', 'Khoảng cách từ trục quay của mâm quay đến mép ngoài đối trọng', 'm'],
                  ['b_3', 'Khoảng an toàn, b₃ ≥ 0,8 m', 'm'],
                  ['A, H, \\varphi', 'Khoảng cách giữa hai ray, chiều sâu hố móng, góc mái trượt của đất (Hình 34)', 'm, m, °']
                ],
                html: 'Đường ray phải nằm ngoài mặt trượt của đất; mặt bằng hẹp không dời được thì gia cố giữ mái đất. Vị trí cần trục không ảnh hưởng công trình phụ, công trình thành phố; đường vận chuyển ngắn nhất, tháo lắp dễ.'
              },
              {
                type: 'formula',
                title: 'Chọn và năng suất cần trục tháp',
                tex: 'H = H_L + h_1 + h_2 + h_3;\\quad Q = q_{ck} + q_{tb};\\quad R = b + b_1;\\quad N = q\\cdot n\\cdot K_{tg}\\cdot K_{tt},\\ n = \\frac{3600}{T_{ck}}',
                symbols: [
                  ['q', 'Sức nâng của cần trục', 'T'],
                  ['K_{tg}', 'Hệ số sử dụng thời gian, 0,7 – 0,8', '–'],
                  ['K_{tt}', 'Hệ số sử dụng tải trọng: 1 (gầu ngoạm vật liệu hạt); 0,7 (thùng chuyên dụng); 0,6 (cấu kiện khác nhau); 0,5 (lắp ghép cấu kiện)', '–'],
                  ['N', 'Năng suất', 'T/h']
                ],
                html: 'Từ H, Q, R tra bảng chọn cần trục. Năng suất thực phải lớn hơn tổng khối lượng cần nâng trong một phân khu; không đủ thì chọn thêm vận thăng. Mặt bằng chật, công trình không dài thì dùng loại đối trọng trên, neo vào công trình. <b>Slide không định nghĩa các ký hiệu H_L, h₁, h₂, h₃, b₁</b> nên web không ra bài tính các đại lượng này.'
              },
              {
                type: 'concept',
                title: 'Cần trục tự hành và bơm bê tông',
                html: '<ul><li>Cần trục tự hành: chọn tương tự cần trục tháp (H, Q, tầm với L = l₁ + l₂ tìm cực tiểu theo góc nâng α; e = 1 – 1,5 m khoảng an toàn; 2a bề rộng công trình tính từ mép dàn giáo); năng suất như cần trục tháp.</li><li>Bơm: thành phần và độ sụt phải thử nghiệm, bơm thử; trời nóng che hoặc sơn trắng ống; rửa ống sau khi dùng; năng suất cao nhưng đổ một lần, khó thi công dây chuyền, ván khuôn luân chuyển ít; độ sụt cao, nước nhiều dễ nứt mặt hoặc ninh kết lâu.</li></ul>'
              }
            ]
          }
        ]
      },
      {
        id: 'c10.4',
        title: '10.4. Đổ bê tông',
        sections: [
          {
            id: 'c10.4.1',
            title: 'Yêu cầu và bốn nguyên tắc đổ bê tông',
            source: 'Slide Ch10 tr.32 – 38; TCVN 4453 mục 6.4, Bảng 16',
            blocks: [
              {
                type: 'concept',
                title: 'Yêu cầu chung',
                html: '<ul><li>Nghiệm thu ván khuôn, cốt thép trước khi đổ; nền chuẩn bị tốt; ván khuôn kín khít; mùa hè tưới nước ván khuôn.</li><li>Giám sát ván khuôn, giàn giáo trong khi đổ; không làm sai lệch cốt thép, lớp bảo vệ.</li><li>Không dùng đầm dùi để dịch chuyển ngang BT trong cốp pha; đổ liên tục đến khi xong một kết cấu theo thiết kế (TCVN 6.4.1).</li><li>Mưa phải che chắn; ngừng quá thời gian Bảng 18 thì đợi BT đạt 25 daN/cm² mới đổ tiếp, xử lý làm nhám mặt.</li></ul>'
              },
              {
                type: 'compare',
                title: 'Bốn nguyên tắc đổ bê tông',
                head: ['Nguyên tắc', 'Nội dung', 'Mục đích'],
                rows: [
                  ['1. Chiều cao rơi tự do', 'TCVN: ≤ 1,5 m; lớn hơn dùng máng nghiêng hoặc ống vòi voi; > 10 m dùng ống vòi voi có thiết bị chấn động', 'Tránh phân tầng'],
                  ['2. Đổ từ trên xuống', 'Sàn công tác lắp cao hơn kết cấu cần đổ', 'Đảm bảo năng suất lao động'],
                  ['3. Đổ từ xa về gần', 'So với vị trí tiếp nhận vữa; dùng sàn công tác', 'Người, phương tiện không đi lại trên BT vừa đổ'],
                  ['4. Đổ nhiều lớp (khối lớn)', 'Lớp trên chồng lên lớp dưới trước khi lớp dưới bắt đầu đông kết; chiều dày theo bán kính ảnh hưởng của đầm', 'Liên kết giữa các lớp']
                ]
              },
              {
                type: 'note',
                html: 'Slide ghi chiều cao rơi tự do ≤ <b>2,5 m</b>; từ 2,5 m dùng máng nghiêng (cao ≤ 5 m) hoặc ống vòi voi (≥ 5 m). TCVN 4453 mục 6.4.2 – 6.4.3 quy định <b>1,5 m</b>; web lấy theo TCVN. Ống vòi voi lệch không quá 0,25 m trên 1 m cao, đoạn dưới cùng thẳng đứng; máng nghiêng rộng ≥ 3 – 3,5 lần cỡ hạt lớn nhất, cuối máng có phễu thẳng đứng.'
              },
              {
                type: 'formula',
                title: 'Diện tích đổ bê tông liên tục cho phép',
                tex: 'F \\le \\frac{Q\\,(t_0 - t_1)\\,K}{h}',
                symbols: [
                  ['Q', 'Năng suất đổ BT đã chọn (slide ghi m³/đợt; dùng cùng đơn vị thời gian với t)', 'm³/h'],
                  ['K', 'Hệ số vận chuyển vữa không đồng đều, 0,8 – 0,9', '–'],
                  ['t_1', 'Thời gian vận chuyển một đợt vữa', 'h'],
                  ['t_0', 'Thời gian bắt đầu đông kết của BT kể từ khi trộn xong', 'h'],
                  ['h', 'Chiều dày mỗi lớp BT, h = 0,75 – 0,8 h_đầm', 'm'],
                  ['F', 'Diện tích lớp vữa BT rải trong khuôn', 'm²']
                ]
              },
              {
                type: 'compare',
                title: 'Sơ đồ đổ BT liên tục (F₀: diện tích cần đổ)',
                head: ['Sơ đồ', 'Điều kiện áp dụng'],
                rows: [
                  ['Xếp chồng', 'F₀ < F'],
                  ['Bậc thang', 'F₀ > F, diện tích đổ lớn, chiều cao lớn'],
                  ['Lớp xiên', 'F₀ > F, diện tích đổ lớn, chiều cao nhỏ']
                ]
              },
              {
                type: 'table',
                title: 'TCVN 4453 Bảng 16. Chiều dày lớp đổ BT',
                head: ['Phương pháp đầm', 'Chiều dày cho phép mỗi lớp'],
                rows: [
                  ['Đầm dùi', '1,25 chiều dài phần công tác của đầm (20 – 40 cm)'],
                  ['Đầm mặt: kết cấu không cốt thép và cốt thép đơn', '20 cm'],
                  ['Đầm mặt: kết cấu cốt thép kép', '12 cm'],
                  ['Đầm thủ công', '20 cm']
                ]
              },
              {
                type: 'concept',
                title: 'Đổ BT từng loại kết cấu (TCVN 6.4.7 – 6.4.11)',
                html: '<ul><li>Móng: chỉ đổ lên lớp đệm sạch trên nền đất cứng.</li><li>Cột cao &lt; 5 m, tường cao &lt; 3 m nên đổ liên tục; cột cạnh &lt; 40 cm, tường dày &lt; 15 cm hoặc cột đai chồng chéo thì đổ liên tục từng giai đoạn cao 1,5 m; cột &gt; 5 m, tường &gt; 3 m chia nhiều đợt với mạch ngừng hợp lý.</li><li>Dầm, bản toàn khối với cột, tường: đổ xong cột, tường, dừng 1 – 2 giờ cho co ngót ban đầu rồi đổ dầm, bản. Dầm và bản sàn đổ đồng thời; dầm cao &gt; 80 cm có thể đổ riêng với mạch ngừng thích hợp.</li><li>Vòm: đổ đồng thời từ hai chân lên đỉnh; khẩu độ &lt; 10 m đổ liên tục; &gt; 10 m cứ 2 – 3 m có mạch ngừng rộng 0,6 – 0,8 m vuông góc trục vòm.</li></ul>'
              }
            ]
          }
        ]
      },
      {
        id: 'c10.5',
        title: '10.5. Mạch ngừng thi công',
        sections: [
          {
            id: 'c10.5.1',
            title: 'Khái niệm, thời gian, vị trí và xử lý mạch ngừng',
            source: 'Slide Ch10 tr.39 – 46; TCVN 4453 mục 6.6, Bảng 18',
            blocks: [
              {
                type: 'concept',
                title: 'Định nghĩa và lý do',
                html: '<p>Mạch ngừng là chỗ gián đoạn trong thi công BT được bố trí ở những nơi nhất định; tại đó lớp BT sau được đổ khi lớp BT trước đã đông cứng. Lý do: kỹ thuật; tổ chức (khả năng cung cấp nhỏ hơn nhiều yêu cầu); thời tiết khí hậu.</p><p>Thời gian ngừng không quá dài, không quá ngắn; thích hợp nhất <b>20 – 24 h</b>. Vị trí: thuận tiện thi công và kết cấu làm việc gần đúng thiết kế; TCVN: nơi lực cắt và mô men uốn tương đối nhỏ, vuông góc với phương truyền lực nén.</p>'
              },
              {
                type: 'compare',
                title: 'Vị trí mạch ngừng các kết cấu',
                head: ['Kết cấu', 'Vị trí'],
                rows: [
                  ['Cột', 'Mặt trên móng; mặt dưới dầm, xà hoặc dưới công xôn đỡ dầm cần trục; mặt trên dầm cần trục. Không đổ liên tục với dầm, bản thì mạch ngừng cách mặt dưới dầm, bản 2 – 3 cm'],
                  ['Dầm', 'h_d < 80 cm: đổ cùng sàn (toàn khối). h_d ≥ 80 cm: mạch ngừng trong dầm, dưới mặt dưới sàn 2 – 3 cm'],
                  ['Sàn phẳng (không sườn)', 'Bất kỳ vị trí nào song song cạnh ngắn của sàn'],
                  ['Sàn sườn, đổ song song dầm chính', 'Trong hai khoảng 1/4 nhịp ở giữa nhịp dầm và sàn'],
                  ['Sàn sườn, đổ song song dầm phụ', 'Trong đoạn 1/3 giữa nhịp (1/3L – 2/3L)'],
                  ['Vỏ, vòm', 'Slide: L ≤ 12 m đổ liên tục đối xứng từ 2 chân vào đỉnh; L ≥ 15 – 20 m đổ có mạch ngừng thành dải song song từ chân đến đỉnh. TCVN: < 10 m liên tục; > 10 m mạch ngừng mỗi 2 – 3 m']
                ]
              },
              {
                type: 'concept',
                title: 'Cấu tạo và xử lý mạch ngừng',
                html: '<ul><li>Phẳng, nhẵn, vuông góc với phương truyền lực nén. Mạch ngừng ngang đặt ở vị trí bằng chiều cao cốp pha; mạch ngừng đứng hoặc nghiêng cấu tạo bằng lưới thép mắt 5 – 10 mm có khuôn chắn.</li><li>Xử lý: vệ sinh sạch, tưới nước xi măng; đánh sờm (làm nhám) bề mặt BT cũ; dùng phụ gia kết dính; đặt sẵn lưới thép chịu cắt (mạch ngừng đứng).</li><li>TCVN: lớp dưới chưa đạt 25 daN/cm² thì không được làm công tác chuẩn bị trên mặt; sau 4 – 10 giờ dùng vòi phun nước, bàn chải sắt làm nhám; trước khi đổ vệ sinh sạch, hút khô nước.</li></ul>'
              },
              {
                type: 'table',
                title: 'TCVN 4453 Bảng 18. Thời gian ngừng cho phép khi đổ BT không phụ gia (phút)',
                head: ['Nhiệt độ trong khối khi đổ (°C)', 'XM Poóclăng', 'XM Poóclăng – xỉ, XM Puzolan'],
                rows: [
                  ['> 30', '60', '90'],
                  ['20 – 30', '90', '120'],
                  ['10 – 20', '135', '180']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c10.6',
        title: '10.6. Đầm bê tông',
        sections: [
          {
            id: 'c10.6.1',
            title: 'Bản chất và các phương pháp đầm',
            source: 'Slide Ch10 tr.47 – 59; TCVN 4453 mục 6.4.14',
            blocks: [
              {
                type: 'concept',
                title: 'Bản chất đầm và đầm thủ công',
                html: '<p>Đầm: tác dụng lực vào BT (trong lòng hay mặt ngoài) làm khối BT đồng nhất, đặc chắc, không rỗng trong, rỗ ngoài, bám chắc cốt thép. Đầm cơ giới gây chấn động làm giảm ma sát giữa các hạt, tăng độ chảy, đẩy không khí ra.</p><ul><li>Đầm thủ công: khối lượng nhỏ, chất lượng không cao (BT lót) hoặc nơi không đầm máy được; đầm đến khi vữa không lún và nổi sữa xi măng.</li><li>Đầm gang 8 – 10 kg cho vữa độ sụt &lt; 6 cm (nền, sàn); nâng cách mặt BT 10 – 20 cm, nhát sau đè nhát trước khoảng 5 cm.</li><li>Xà beng, que chọc sắt: khối nhỏ, tiết diện nhỏ, thép dày, độ sụt ≥ 7 cm (cột, tường, dầm); chọc xuống lớp dưới khoảng 5 cm; gõ vồ gỗ vào thành ván khuôn.</li></ul><p>Đầm cơ giới: khối lượng lớn, chất lượng cao; đầm được vữa sụt nhỏ nên tiết kiệm xi măng 10 – 15%; năng suất cao, tránh khuyết tật.</p>'
              },
              {
                type: 'compare',
                title: 'So sánh ba loại đầm cơ giới',
                head: ['Tiêu chí', 'Đầm dùi (trong)', 'Đầm bàn (mặt)', 'Đầm ngoài'],
                rows: [
                  ['Cấu tạo', 'Đầu rung (vỏ gang, lõi nón lệch tâm), dây mềm, động cơ; dây mềm + đầu rung dài 4 – 6 m', 'Động cơ có quả lệch tâm và mặt đầm', 'Động cơ, bản, móc vào sườn ván khuôn bằng bu lông'],
                  ['Áp dụng', 'Kết cấu có chiều dày lớn: cột, dầm, tường', 'Kết cấu bề mặt rộng: sàn, nền', 'Kết cấu mỏng (tường) hoặc thép dày; chủ yếu ở nhà máy BT đúc sẵn; ít dùng ở hiện trường vì ván khuôn phải rất chắc'],
                  ['Thời gian một vị trí', '15 – 60 s', '30 – 50 s', '–'],
                  ['Bố trí', 'Ô cờ a = 1,5R; tam giác đều a = 1,7 – 1,8R (năng suất cao hơn); l₁ ≤ 0,5R tới ván khuôn; l₂ ≥ 2R tới chỗ đổ tiếp', 'Chồng lên nhau 3 – 5 cm; nhấc lên di chuyển, không kéo lướt', 'Bố trí lệch nhau']
                ]
              },
              {
                type: 'concept',
                title: 'Kỹ thuật đầm dùi',
                html: '<ul><li>Đầm vuông góc mặt BT; rút lên, dùi xuống từ từ.</li><li>Đổ nhiều lớp: cắm vào lớp dưới 5 – 10 cm (slide); TCVN 6.4.14: cắm sâu vào lớp đã đổ trước <b>10 cm</b>, bước di chuyển không vượt quá <b>1,5R</b>.</li><li>Đầm kỹ khi vữa không lún nữa, nước xi măng nổi lên mặt, bọt khí không còn.</li><li>Đầm lại (nếu cần) sau 1,5 – 2 giờ, chỉ cho kết cấu bề mặt lớn (sàn mái, sân, mặt đường), không đầm lại BT khối lớn.</li></ul>'
              },
              {
                type: 'note',
                html: 'Slide ghi chiều dày mỗi lớp không vượt quá 3/4 chiều dài đầu rung; TCVN 4453 Bảng 16 cho phép đến 1,25 chiều dài phần công tác của đầm (20 – 40 cm). Web lấy theo TCVN. Sơ đồ tam giác a = 1,7 – 1,8R của slide lớn hơn bước 1,5R của TCVN.'
              },
              {
                type: 'formula',
                title: 'Năng suất đầm dùi',
                tex: 'N_{lt} = \\pi R^2\\,h\\,n\\,k,\\qquad n = \\frac{3600}{T_{ck}},\\ T_{ck} = t_1 + t_2,\\qquad N = K_t\\,N_{lt}',
                symbols: [
                  ['R', 'Bán kính tác dụng của đầm', 'm'],
                  ['h', 'Chiều dày lớp BT cần đầm', 'm'],
                  ['k', 'Hệ số kể đến sự chồng lên nhau, 0,7 – 0,8', '–'],
                  ['t_1', 'Thời gian đầm tại một vị trí', 's'],
                  ['t_2', 'Thời gian dịch chuyển, thường 5 – 8 s', 's'],
                  ['K_t', 'Hệ số sử dụng thời gian, 0,6 – 0,85', '–']
                ],
                html: 'Slide ghi N (m³/ca); với n tính theo giờ thì $N_{lt}$ có đơn vị m³/h, nhân số giờ làm việc trong ca để ra m³/ca. File giải đề dùng $P = 2r_0^2\\delta\\cdot 3600/(t_1 + t_2)$ (diện tích ô vuông cạnh $\\sqrt{2}\\,r_0$); web theo slide.'
              },
              {
                type: 'formula',
                title: 'Năng suất đầm bàn',
                tex: 'N_{lt} = F\\,h\\,n\\,K,\\qquad n = \\frac{3600}{T_{ck}},\\qquad N = K_t\\,N_{lt}',
                symbols: [
                  ['F', 'Diện tích mặt đầm F = a × b', 'm²'],
                  ['h', 'Chiều dày lớp BT cần đầm', 'm'],
                  ['K', 'Hệ số đầm chồng lên nhau, 0,8 – 0,9', '–'],
                  ['Z', 'Số giờ đầm trong 1 ca', 'h'],
                  ['K_t', 'Hệ số sử dụng thời gian, 0,6 – 0,85', '–']
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'c10.7',
        title: '10.7. Bảo dưỡng và sửa chữa khuyết tật',
        sections: [
          {
            id: 'c10.7.1',
            title: 'Bảo dưỡng bê tông',
            source: 'Slide Ch10 tr.60 – 62; TCVN 4453 mục 6.5, Bảng 17',
            blocks: [
              {
                type: 'concept',
                title: 'Khái niệm và biện pháp',
                html: '<p>Tạo điều kiện tốt nhất cho sự đông kết, ngăn ảnh hưởng có hại: cung cấp đủ nhiệt độ, độ ẩm, tránh va chạm.</p><ul><li>Mùa hè (t &gt; 30°C): nước bốc hơi nhanh, không đủ nước thủy hóa ⇒ BT kém, phổ biến trắng mặt; bảo dưỡng sau 7 – 8 giờ.</li><li>Mùa đông: nhiệt độ thấp làm chậm phát triển cường độ; phủ bao tải gai tưới ẩm; mưa che bạt.</li><li>Tránh chấn động: không đi lại, kê giáo, va chạm khi BT chưa đạt <b>25 kG/cm²</b>.</li></ul>'
              },
              {
                type: 'table',
                title: 'TCVN 4453 Bảng 17. Thời gian bảo dưỡng ẩm (TCVN 5592:1991)',
                head: ['Vùng', 'Mùa (tháng)', 'R^th_BD (%R₂₈)', 'T^ct_BD (ngày đêm)'],
                rows: [
                  ['A (từ Diễn Châu trở ra Bắc)', 'Hè IV – IX', '50 – 55', '3'],
                  ['A', 'Đông X – III', '40 – 50', '4'],
                  ['B (Đông Trường Sơn, Diễn Châu – Thuận Hải)', 'Khô II – VII', '55 – 60', '4'],
                  ['B', 'Mưa VIII – I', '35 – 40', '2'],
                  ['C (Tây Nguyên, Nam Bộ)', 'Khô XII – IV', '70', '6'],
                  ['C', 'Mưa V – XI', '30', '1']
                ]
              }
            ]
          },
          {
            id: 'c10.7.2',
            title: 'Khuyết tật và cách sửa chữa',
            source: 'Slide Ch10 tr.63 – 66',
            blocks: [
              {
                type: 'compare',
                title: 'Ba khuyết tật thường gặp',
                head: ['Khuyết tật', 'Nguyên nhân', 'Cách sửa'],
                rows: [
                  ['Rỗ mặt (chưa tới cốt thép)', 'Phân tầng; lớp BT quá dày; trộn không đều; mất nước xi măng; đầm không kỹ; thép ken dày hoặc cốt liệu sai quy cách', 'Tẩy sạch đá vùng rỗ, rửa nước, đợi khô, trát vữa xi măng mác cao hơn BT'],
                  ['Rỗ sâu (tới cốt thép)', 'Như trên', 'Đục hết đến lớp BT tốt, đánh sờm, rửa, cạo rỉ thép, trát BT sỏi nhỏ mác cao hơn; cần thì ghép ván khuôn đổ và đầm chặt'],
                  ['Rỗ thấu suốt', 'Như trên', 'Chống đỡ kết cấu nếu cần; tẩy đến BT tốt; ghép ván khuôn bao quanh, bơm vữa BT mác cao qua lỗ; tổn hại nặng thì dùng ván khuôn BTCT để lại làm lớp gia cường'],
                  ['Nứt nẻ (chân chim)', 'Co ngót không đều, bảo dưỡng không đúng quy trình; sai sót thi công. Hay gặp ở khối lớn, sàn 2 lớp thép, sàn nhiều ống ngầm', 'Bảo dưỡng thêm 1 – 2 tuần; nứt nhỏ trát vữa xi măng; nứt lớn phun vữa hoặc đục mở rộng, đổ BT sỏi nhỏ mác cao'],
                  ['Trắng mặt', 'Bảo dưỡng không tốt, thiếu nước thủy hóa (hay gặp ở móng)', 'Đắp bao tải, cát hoặc mùn cưa, tưới nước thường xuyên 5 – 7 ngày']
                ]
              },
              {
                type: 'exam',
                html: 'Hay hỏi: rơi tự do <b>≤ 1,5 m (TCVN)</b>; trộn thủ công <b>≤ 15 – 20 phút, +15% xi măng</b>; mạch ngừng <b>20 – 24 h</b>, dầm <b>≥ 80 cm</b> ngừng dưới sàn 2 – 3 cm; sàn sườn <b>1/4 hoặc 1/3 – 2/3</b>; đầm dùi <b>15 – 60 s, l₁ ≤ 0,5R, l₂ ≥ 2R</b>; đầm bàn <b>30 – 50 s, chồng 3 – 5 cm</b>; bơm <b>≤ 7 tầng di động</b>; tránh va chạm khi BT <b>&lt; 25 kG/cm²</b>.'
              }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { id: 'c10-f1', front: 'Trộn thủ công: sân trộn, thời gian một cối, hao phí xi măng?', back: 'Sân ≥ 3×3 m; ≤ 15 – 20 phút/cối; muốn bằng trộn máy phải tốn thêm 15% xi măng.', source: 'Slide Ch10 tr.6' },
      { id: 'c10-f2', front: 'Ba loại máy trộn và dung tích?', back: 'Thùng lật nghiêng 100 – 250 l; trộn đứng có bàn gạt 200 – 400 l; liên tục hình trụ 450 – 4500 l.', source: 'Slide Ch10 tr.7' },
      { id: 'c10-f3', front: 'Trình tự đổ vật liệu vào máy trộn?', back: 'Đổ 15 – 20% nước, rồi xi măng và cốt liệu cùng lúc, đổ dần liên tục nước còn lại. Sau 2 giờ làm việc quay cốt liệu lớn + nước 5 phút chống bám dính.', source: 'TCVN 4453 mục 6.2.5, 6.2.7' },
      { id: 'c10-f4', front: 'Bảng 13: thời gian trộn tối thiểu?', back: 'Sụt < 10 mm: 2 / 2,5 / 3 phút; 10 – 50 mm: 1,5 / 2 / 2,5; > 50 mm: 1 / 1,5 / 2 (máy < 500 / 500 – 1000 / > 1000 l).', source: 'TCVN 4453 Bảng 13' },
      { id: 'c10-f5', front: 'Năng suất máy trộn?', back: '$N = V n K_1 K_2/1000$ (m³/h), V lít; $n = 3600/T_{ck}$, $T_{ck} = t_1 + … + t_5$.', source: 'Slide Ch10 tr.10' },
      { id: 'c10-f6', front: 'Bảng 14: thời gian lưu hỗn hợp BT không phụ gia?', back: '> 30°C: 30 phút; 20 – 30°C: 45; 10 – 20°C: 60; 5 – 10°C: 90.', source: 'TCVN 4453 Bảng 14' },
      { id: 'c10-f7', front: 'Xe ben chở BT: cự ly, chiều dày lớp BT?', back: '1 – 15 km; lớp BT trong thùng ≥ 40 cm để tránh phân tầng.', source: 'Slide Ch10 tr.14; TCVN 6.3.4' },
      { id: 'c10-f8', front: 'Năng suất vận thăng và cần trục thiếu nhi?', back: 'Vận thăng thường 20 T/ca; cần trục thiếu nhi 30 T/ca (thùng 0,15 – 0,3 m³).', source: 'Slide Ch10 tr.18' },
      { id: 'c10-f9', front: 'Bơm BT: ống, thời gian dừng, số tầng?', back: 'Ống thép Ø130 – 200 mm, đoạn 1,5 – 4 m; không dừng quá 2 h; ≤ 7 tầng bơm di động, > 7 tầng bơm cố định.', source: 'Slide Ch10 tr.30 – 31' },
      { id: 'c10-f10', front: 'Hệ số K_tt của cần trục khi nâng BT bằng thùng chuyên dụng?', back: '0,7 (gầu ngoạm 1; cấu kiện khác 0,6; lắp ghép 0,5); K_tg = 0,7 – 0,8.', source: 'Slide Ch10 tr.25' },
      { id: 'c10-f11', front: 'Chiều cao rơi tự do cho phép của BT?', back: 'TCVN 4453: ≤ 1,5 m; lớn hơn dùng máng nghiêng hoặc ống vòi voi; > 10 m ống vòi voi có chấn động. (Slide ghi 2,5 m.)', source: 'TCVN 4453 mục 6.4.2 – 6.4.3' },
      { id: 'c10-f12', front: 'Diện tích đổ BT liên tục?', back: '$F \\le Q(t_0 - t_1)K/h$; K = 0,8 – 0,9; h = 0,75 – 0,8 h_đầm. F₀ < F xếp chồng; F₀ > F bậc thang (cao) hoặc lớp xiên (thấp).', source: 'Slide Ch10 tr.37 – 38' },
      { id: 'c10-f13', front: 'Bảng 16: chiều dày lớp đổ?', back: 'Đầm dùi 1,25 chiều dài phần công tác (20 – 40 cm); đầm mặt 20 cm (thép đơn), 12 cm (thép kép); thủ công 20 cm.', source: 'TCVN 4453 Bảng 16' },
      { id: 'c10-f14', front: 'Thời gian mạch ngừng thích hợp?', back: '20 – 24 h.', source: 'Slide Ch10 tr.41' },
      { id: 'c10-f15', front: 'Mạch ngừng dầm cao ≥ 80 cm đặt ở đâu?', back: 'Trong dầm, dưới mặt dưới sàn 2 – 3 cm.', source: 'Slide Ch10 tr.43; TCVN 6.6.5' },
      { id: 'c10-f16', front: 'Mạch ngừng sàn sườn?', back: 'Đổ song song dầm chính: trong 2 khoảng 1/4 nhịp ở giữa; đổ song song dầm phụ: đoạn 1/3 giữa nhịp (1/3 – 2/3L).', source: 'Slide Ch10 tr.44; TCVN 6.6.7' },
      { id: 'c10-f17', front: 'Bảng 18: thời gian ngừng cho phép (XM Poóclăng)?', back: '> 30°C: 60 phút; 20 – 30°C: 90; 10 – 20°C: 135 (XM xỉ, puzolan: 90 / 120 / 180).', source: 'TCVN 4453 Bảng 18' },
      { id: 'c10-f18', front: 'Kỹ thuật đầm dùi?', back: '15 – 60 s/vị trí; ô cờ a = 1,5R, tam giác 1,7 – 1,8R; l₁ ≤ 0,5R, l₂ ≥ 2R; cắm lớp dưới 10 cm (TCVN).', source: 'Slide Ch10 tr.53, 55; TCVN 6.4.14' },
      { id: 'c10-f19', front: 'Năng suất đầm dùi?', back: '$N_{lt} = \\pi R^2 h n k$, k = 0,7 – 0,8; t₂ = 5 – 8 s; $N = K_t N_{lt}$, K_t = 0,6 – 0,85.', source: 'Slide Ch10 tr.54' },
      { id: 'c10-f20', front: 'Kỹ thuật đầm bàn?', back: '30 – 50 s/vị trí; hai vị trí chồng 3 – 5 cm; nhấc lên di chuyển, không kéo lướt; K = 0,8 – 0,9.', source: 'Slide Ch10 tr.57 – 58' },
      { id: 'c10-f21', front: 'Bảo dưỡng mùa hè bắt đầu khi nào? Tránh va chạm đến khi nào?', back: 'Sau 7 – 8 giờ; không đi lại, kê giáo khi BT chưa đạt 25 kG/cm².', source: 'Slide Ch10 tr.61 – 62' },
      { id: 'c10-f22', front: 'Bảng 17: vùng A mùa hè?', back: 'R^th_BD = 50 – 55% R₂₈; bảo dưỡng 3 ngày đêm (mùa đông 40 – 50%, 4 ngày đêm).', source: 'TCVN 4453 Bảng 17' },
      { id: 'c10-f23', front: 'Sửa trắng mặt BT?', back: 'Đắp bao tải, cát hoặc mùn cưa, tưới nước thường xuyên 5 – 7 ngày.', source: 'Slide Ch10 tr.66' }
    ]
  }
];
