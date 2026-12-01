/* =========================================================================
   data/exercises.js – Ngân hàng bài tập (biến toàn cục EXERCISES_DATA)
   Gồm: trắc nghiệm (mcq), sắp xếp trình tự (order), tự luận (essay),
   tính toán (calc, mã T1–T24 theo dàn ý; có random() để sinh đề số liệu mới).
   Bài tính ván khuôn tính theo TCVN 4453:1995 Phụ lục A.
   Trong random/solve dùng tiện ích KT.fmt, KT.fmtTex, KT.rand, KT.pick, KT.round (khai báo trong app.js).
   ========================================================================= */
const EXERCISES_DATA = [
/* ===================================================================
     CHƯƠNG 1. ĐẤT VÀ CÔNG TÁC ĐẤT
     =================================================================== */
  {
    id: 'c1-q1', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.3',
    question: 'Công tác nào sau đây được định nghĩa là "nâng độ cao mặt đất tự nhiên lên độ cao thiết kế"?',
    options: [
      { text: 'Đắp', correct: true, explain: 'Đúng. Thể tích đất đắp ký hiệu V−.' },
      { text: 'Lấp', correct: false, explain: 'Lấp làm chỗ trũng cao bằng khu vực xung quanh, không phải tới độ cao thiết kế.' },
      { text: 'San', correct: false, explain: 'San là làm phẳng một diện tích đất, gồm cả đào và đắp.' },
      { text: 'Hớt (bóc)', correct: false, explain: 'Hớt là lấy lớp đất không sử dụng ở trên.' }
    ]
  },
  {
    id: 'c1-q2', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.3',
    question: 'Công tác "san" đất bao gồm:',
    options: [
      { text: 'Chỉ đào', correct: false, explain: 'San gồm cả đào và đắp.' },
      { text: 'Chỉ đắp', correct: false, explain: 'San gồm cả đào và đắp.' },
      { text: 'Cả đào và đắp', correct: true, explain: 'Đúng: san là làm phẳng một diện tích đất, bao gồm đào và đắp.' },
      { text: 'Bóc lớp đất không sử dụng ở trên', correct: false, explain: 'Đó là công tác hớt (bóc).' }
    ]
  },
  {
    id: 'c1-q3', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.2',
    question: 'Theo độ bền, công trình đất được chia thành:',
    options: [
      { text: 'Công trình chạy dài và công trình tập trung', correct: false, explain: 'Đây là cách phân loại theo hình dạng công trình.' },
      { text: 'Công trình vĩnh cửu và công trình tạm thời', correct: true, explain: 'Đúng. Vĩnh cửu: sử dụng lâu dài; tạm thời: chỉ phục vụ trong thời gian thi công.' },
      { text: 'Công trình đào và công trình đắp', correct: false, explain: 'Đào, đắp là các loại công tác đất.' },
      { text: 'Công trình nổi và công trình ngầm', correct: false, explain: 'Slide không phân loại theo cách này.' }
    ]
  },
  {
    id: 'c1-q4', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.4',
    question: 'Công thức tính độ ẩm của đất là:',
    options: [
      { text: 'W = (G − G₀)/G₀ × 100%', correct: true, explain: 'Đúng. G: trọng lượng mẫu tự nhiên, G₀: trọng lượng mẫu khô.' },
      { text: 'W = (G − G₀)/G × 100%', correct: false, explain: 'Sai mẫu số: phải chia cho trọng lượng đất khô G₀.' },
      { text: 'W = (V − V₀)/V₀ × 100%', correct: false, explain: 'Đây là công thức độ tơi xốp ρ.' },
      { text: 'W = G/V', correct: false, explain: 'Đây là công thức trọng lượng riêng γ.' }
    ]
  },
  {
    id: 'c1-q5', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.4',
    question: 'Đất có độ ẩm W = 18% được xếp vào loại:',
    options: [
      { text: 'Đất khô', correct: false, explain: 'Đất khô có W < 5%.' },
      { text: 'Đất ẩm', correct: true, explain: 'Đúng: đất ẩm có W = 5% – 30%.' },
      { text: 'Đất ướt', correct: false, explain: 'Đất ướt có W > 30%.' },
      { text: 'Đất bão hòa', correct: false, explain: 'Slide chỉ chia 3 loại: khô, ẩm, ướt.' }
    ]
  },
  {
    id: 'c1-q6', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.8',
    question: 'Trong công thức độ tơi xốp ρ = (V − V₀)/V₀, V₀ là:',
    options: [
      { text: 'Thể tích đất sau khi đào lên, trong gầu hoặc thùng xe', correct: false, explain: 'Đó là V.' },
      { text: 'Thể tích đất nguyên thổ, còn nằm nguyên vị trí', correct: true, explain: 'Đúng.' },
      { text: 'Thể tích đất sau khi đầm', correct: false, explain: 'Slide không dùng V₀ cho đất đã đầm.' },
      { text: 'Thể tích nước trong đất', correct: false, explain: 'Không liên quan độ tơi xốp.' }
    ]
  },
  {
    id: 'c1-q7', chapter: 1, type: 'mcq', source: 'Slide Ch1 Bảng 3',
    question: 'Độ tơi xốp ban đầu của đất dính cấp I – IV là:',
    options: [
      { text: '8 – 15%', correct: false, explain: 'Đây là độ tơi xốp ban đầu của đất cát, sỏi.' },
      { text: '20 – 30%', correct: true, explain: 'Đúng theo Bảng 3.' },
      { text: '30 – 45%', correct: false, explain: 'Đây là độ tơi xốp ban đầu của đất đá.' },
      { text: '3 – 4%', correct: false, explain: 'Đây là độ tơi xốp sau khi đầm của đất dính cấp I – IV.' }
    ]
  },
  {
    id: 'c1-q8', chapter: 1, type: 'mcq', source: 'Slide Ch1 Bảng 3',
    question: 'Độ tơi xốp sau khi đầm của đất đá là:',
    options: [
      { text: '1 – 2,5%', correct: false, explain: 'Đây là của đất cát, sỏi.' },
      { text: '3 – 4%', correct: false, explain: 'Đây là của đất dính cấp I – IV.' },
      { text: '10 – 30%', correct: true, explain: 'Đúng theo Bảng 3.' },
      { text: '30 – 45%', correct: false, explain: 'Đây là độ tơi xốp ban đầu của đất đá.' }
    ]
  },
  {
    id: 'c1-q9', chapter: 1, type: 'mcq', source: 'Slide Ch1 Bảng 2',
    question: 'Chiều sâu lớn nhất của hố đào không cần chống trong đất cát pha là:',
    options: [
      { text: '1 m', correct: false, explain: '1 m áp dụng cho đất cát và đất lẫn sỏi sạn.' },
      { text: '1,25 m', correct: true, explain: 'Đúng theo Bảng 2.' },
      { text: '1,5 m', correct: false, explain: '1,5 m áp dụng cho đất thịt và đất sét.' },
      { text: '2 m', correct: false, explain: '2 m áp dụng cho đất thịt chắc, sét chắc.' }
    ]
  },
  {
    id: 'c1-q10', chapter: 1, type: 'mcq', source: 'Slide Ch1 Bảng 2',
    question: 'Đất thịt chắc và đất sét chắc (phải dùng cuốc chim, xà beng) được đào thẳng đứng không cần chống tới chiều sâu:',
    options: [
      { text: '1 m', correct: false, explain: 'Của đất cát, đất lẫn sỏi sạn.' },
      { text: '1,25 m', correct: false, explain: 'Của đất cát pha.' },
      { text: '1,5 m', correct: false, explain: 'Của đất thịt và đất sét (không chắc).' },
      { text: '2 m', correct: true, explain: 'Đúng theo Bảng 2.' }
    ]
  },
  {
    id: 'c1-q11', chapter: 1, type: 'mcq', source: 'Slide Ch1 Bảng 1',
    question: 'Hố đào tạm thời sâu 3 m trong đất cát pha, độ dốc mái lớn nhất cho phép là:',
    options: [
      { text: '45°, tỉ lệ 1:1', correct: false, explain: 'Đó là đất mượn hoặc đất cát, cát cuội ẩm ở 3 m.' },
      { text: '56°, tỉ lệ 1:0,67', correct: true, explain: 'Đúng theo Bảng 1.' },
      { text: '76°, tỉ lệ 1:0,25', correct: false, explain: 'Đó là đất cát pha ở chiều sâu 1,5 m, hoặc đất sét ở 3 m.' },
      { text: '50°, tỉ lệ 1:0,85', correct: false, explain: 'Đó là đất cát pha ở chiều sâu 5 m.' }
    ]
  },
  {
    id: 'c1-q12', chapter: 1, type: 'mcq', source: 'Slide Ch1 Bảng 1',
    question: 'Theo Bảng 1, loại đất nào được đào thẳng đứng (1:0) ở chiều sâu 1,5 m?',
    options: [
      { text: 'Đất mượn', correct: false, explain: 'Đất mượn ở 1,5 m: 56°, 1:0,67.' },
      { text: 'Đất cát và cát cuội ẩm', correct: false, explain: 'Ở 1,5 m: 63°, 1:0,50.' },
      { text: 'Đất cát pha', correct: false, explain: 'Ở 1,5 m: 76°, 1:0,25.' },
      { text: 'Đất sét', correct: true, explain: 'Đúng. Đất thịt, đất sét, hoàng thổ khô ở 1,5 m đều là 90° (1:0).' }
    ]
  },
  {
    id: 'c1-q13', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.10',
    question: 'Lưu tốc cho phép của đất thịt chắc là:',
    options: [
      { text: '0,45 – 0,8 m/s', correct: false, explain: 'Đó là của đất cát.' },
      { text: '0,8 – 1,8 m/s', correct: true, explain: 'Đúng.' },
      { text: '2 – 3,5 m/s', correct: false, explain: 'Đó là của đất đá.' },
      { text: '1,8 – 2 m/s', correct: false, explain: 'Không có trong bảng.' }
    ]
  },
  {
    id: 'c1-q14', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.10',
    question: 'Phát biểu nào đúng về lưu tốc cho phép của đất?',
    options: [
      { text: 'Lưu tốc cho phép càng lớn thì đất càng dễ bị xói', correct: false, explain: 'Ngược lại: càng lớn thì khả năng chống xói càng cao.' },
      { text: 'Là tốc độ dòng chảy mà không gây xói lở đất', correct: true, explain: 'Đúng định nghĩa.' },
      { text: 'Chỉ cần xét với công trình đất tạm thời', correct: false, explain: 'Cần quan tâm với công trình tiếp xúc dòng chảy như đập, kênh, mương.' },
      { text: 'Là tốc độ thấm của nước qua đất', correct: false, explain: 'Không đúng định nghĩa.' }
    ]
  },
  {
    id: 'c1-q15', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.11–13',
    question: 'Khi phân cấp đất cho máy xúc (máy đào), đất được chia thành:',
    options: [
      { text: '9 cấp', correct: false, explain: '9 cấp là phân cấp theo thi công thủ công.' },
      { text: '4 nhóm', correct: true, explain: 'Đúng (Bảng 6).' },
      { text: '3 nhóm', correct: false, explain: '3 nhóm là phân cấp cho máy ủi (Bảng 7).' },
      { text: '5 nhóm', correct: false, explain: 'Không có cách phân này trong slide.' }
    ]
  },
  {
    id: 'c1-q16', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.11',
    question: 'Phân cấp đất theo phương pháp cơ giới dựa vào:',
    options: [
      { text: 'Hao phí thời gian công nhân khi đào một khối lượng nhất định', correct: false, explain: 'Đó là phân cấp theo thủ công.' },
      { text: 'Hao phí ca máy của máy đào 1 gầu khi đào một khối lượng nhất định', correct: true, explain: 'Đúng.' },
      { text: 'Độ ẩm tự nhiên của đất', correct: false, explain: 'Độ ẩm dùng để chia đất khô, ẩm, ướt.' },
      { text: 'Độ tơi xốp của đất', correct: false, explain: 'Không phải cơ sở phân cấp.' }
    ]
  },
  {
    id: 'c1-q17', chapter: 1, type: 'mcq', source: 'Slide Ch1 tr.7',
    question: 'Công thức H = 2C·cosφ / [γ·sin²((90° − φ)/2)] trong slide Chương 1 cho:',
    options: [
      { text: 'Chiều sâu đào thẳng đứng không cần chống, đã kể hệ số an toàn', correct: false, explain: 'Slide lưu ý công thức này chưa kể hệ số an toàn.' },
      { text: 'Chiều sâu đào thẳng đứng không cần chống, chưa kể hệ số an toàn', correct: true, explain: 'Đúng; giá trị tính được không được lớn hơn Bảng 2.' },
      { text: 'Chiều cao mái dốc tự nhiên', correct: false, explain: 'Không phải.' },
      { text: 'Chiều cao lớp đất đầm', correct: false, explain: 'Không phải.' }
    ]
  },
  {
    id: 'c1-e1', chapter: 1, type: 'essay', source: 'Slide Ch1 tr.4–10',
    question: 'Trình bày các tính chất kỹ thuật của đất ảnh hưởng đến thi công đất.',
    answer: '<ol><li><b>Trọng lượng riêng</b> γ = G/V: trọng lượng một đơn vị thể tích đất ở trạng thái tự nhiên.</li><li><b>Độ ẩm</b> W = (G − G₀)/G₀·100%: ảnh hưởng lớn đến đầm đất; khô W < 5%, ẩm 5 – 30%, ướt > 30%.</li><li><b>Độ dốc tự nhiên</b> i: góc lớn nhất của mái dốc khi đào/đắp không gây sụt lở; tra Bảng 1 theo loại đất và chiều sâu (1,5/3/5 m); Bảng 2 chiều sâu đào không cần chống (1/1,25/1,5/2 m).</li><li><b>Độ tơi xốp</b> ρ = (V − V₀)/V₀·100%: Bảng 3 (cát, sỏi 8–15%; đất dính 20–30%; đất đá 30–45% ban đầu).</li><li><b>Lưu tốc cho phép</b>: tốc độ dòng chảy không gây xói lở (cát 0,45–0,8; thịt chắc 0,8–1,8; đất đá 2–3,5 m/s); cần xét với đập, kênh, mương.</li></ol>'
  },
  {
    id: 'c1-e2', chapter: 1, type: 'essay', source: 'Slide Ch1 tr.11–13',
    question: 'Thế nào là phân cấp đất? So sánh các cách phân cấp đất theo thủ công và theo máy.',
    answer: '<ul><li>Phân cấp đất: phân loại đất theo mức độ khó dễ khi thi công; cấp càng cao càng khó thi công.</li><li>Thủ công: dựa vào hao phí thời gian công nhân khi đào một khối lượng nhất định; 9 cấp.</li><li>Cơ giới: dựa vào hao phí ca máy của máy đào 1 gầu; máy xúc 4 nhóm (Bảng 6), máy ủi 3 nhóm (Bảng 7).</li><li>Nêu ví dụ mô tả đất ở nhóm I và nhóm IV của máy xúc.</li></ul>'
  },
  {
    id: 'c1-t5', chapter: 1, type: 'calc', code: 'T5', source: 'Slide Ch1 tr.4, tr.8',
    title: 'Độ ẩm, trọng lượng riêng và độ tơi xốp của mẫu đất',
    params: { G: 1.85, G0: 1.60, V0: 1000, V: 1250 },
    random: function () {
      var V0 = KT.pick([500, 800, 1000, 1200]);
      var gam = KT.rand(1.6, 2.0, 0.01);          // g/cm³ ~ trọng lượng riêng tự nhiên
      var G = KT.round(gam * V0 / 1000, 3);      // kG
      var W = KT.rand(0.06, 0.28, 0.01);
      var G0 = KT.round(G / (1 + W), 3);
      var rho = KT.rand(0.08, 0.30, 0.01);
      var V = Math.round(V0 * (1 + rho));
      return { G: G, G0: G0, V0: V0, V: V };
    },
    solve: function (p) {
      var W = (p.G - p.G0) / p.G0 * 100;
      var gamma = p.G / p.V0 * 1000;               // kG/cm³ đổi ra g/cm³ cho dễ đọc
      var rho = (p.V - p.V0) / p.V0 * 100;
      var loai = W < 5 ? 'đất khô (W < 5%)' : (W <= 30 ? 'đất ẩm (W = 5 – 30%)' : 'đất ướt (W > 30%)');
      return {
        statement: '<p>Lấy một mẫu đất nguyên dạng có thể tích $V_0$ = ' + KT.fmt(p.V0) + ' cm³, cân được G = ' + KT.fmt(p.G, 3) + ' kG. Sấy khô mẫu cân được G₀ = ' + KT.fmt(p.G0, 3) + ' kG. Đào tơi mẫu đất đó và đổ vào ống đong được thể tích V = ' + KT.fmt(p.V) + ' cm³. Tính độ ẩm W, trọng lượng riêng γ (g/cm³) và độ tơi xốp ρ của đất. Đất thuộc loại khô, ẩm hay ướt?</p>',
        given: [['G', KT.fmt(p.G, 3) + ' kG'], ['G_0', KT.fmt(p.G0, 3) + ' kG'], ['V_0', KT.fmt(p.V0) + ' cm³'], ['V', KT.fmt(p.V) + ' cm³']],
        hints: [
          'Độ ẩm: $W = \\dfrac{G - G_0}{G_0}\\cdot 100\\%$.',
          'Trọng lượng riêng: $\\gamma = G/V_0$ (thể tích ở trạng thái tự nhiên).',
          'Độ tơi xốp: $\\rho = \\dfrac{V - V_0}{V_0}\\cdot 100\\%$.'
        ],
        steps: [
          { title: 'Độ ẩm', html: '$W = \\dfrac{' + KT.fmtTex(p.G, 3) + ' - ' + KT.fmtTex(p.G0, 3) + '}{' + KT.fmtTex(p.G0, 3) + '}\\cdot 100 = ' + KT.fmtTex(W, 2) + '\\%$, thuộc ' + loai + '.' },
          { title: 'Trọng lượng riêng', html: '$\\gamma = \\dfrac{G}{V_0} = \\dfrac{' + KT.fmtTex(p.G * 1000, 0) + '\\ \\text{g}}{' + KT.fmtTex(p.V0) + '\\ \\text{cm}^3} = ' + KT.fmtTex(gamma, 3) + '$ g/cm³' },
          { title: 'Độ tơi xốp', html: '$\\rho = \\dfrac{' + KT.fmtTex(p.V) + ' - ' + KT.fmtTex(p.V0) + '}{' + KT.fmtTex(p.V0) + '}\\cdot 100 = ' + KT.fmtTex(rho, 2) + '\\%$' }
        ],
        answers: [
          { key: 'W', label: 'Độ ẩm W', unit: '%', value: W, digits: 2 },
          { key: 'g', label: 'Trọng lượng riêng γ', unit: 'g/cm³', value: gamma, digits: 3 },
          { key: 'rho', label: 'Độ tơi xốp ρ', unit: '%', value: rho, digits: 2 }
        ],
        note: 'Phân loại theo độ ẩm: khô W < 5%, ẩm 5 – 30%, ướt > 30% (Slide Ch1 tr.4). So sánh ρ với Bảng 3 để đoán loại đất.'
      };
    }
  },
  {
    id: 'c1-t4a', chapter: 1, type: 'calc', code: 'T4a', source: 'Slide Ch1 tr.7',
    title: 'Chiều sâu đào thẳng đứng không cần chống (chưa kể hệ số an toàn)',
    params: { C: 12, phi: 18, gamma: 18.5 },
    random: function () {
      return { C: KT.rand(5, 25, 1), phi: KT.rand(10, 30, 1), gamma: KT.rand(16, 20, 0.5) };
    },
    solve: function (p) {
      var r = Math.PI / 180;
      var H = 2 * p.C * Math.cos(p.phi * r) / (p.gamma * Math.pow(Math.sin((90 - p.phi) / 2 * r), 2));
      return {
        statement: '<p>Đất nền có lực dính C = ' + KT.fmt(p.C) + ' kN/m², góc ma sát trong φ = ' + KT.fmt(p.phi) + '°, trọng lượng riêng γ = ' + KT.fmt(p.gamma) + ' kN/m³. Tính chiều sâu đào thẳng đứng không cần chống theo công thức slide Chương 1.</p>',
        given: [['C', KT.fmt(p.C) + ' kN/m²'], ['\\varphi', KT.fmt(p.phi) + '°'], ['\\gamma', KT.fmt(p.gamma) + ' kN/m³']],
        hints: ['$H_{th} = \\dfrac{2C\\cos\\varphi}{\\gamma\\sin^2\\left(\\frac{90^\\circ - \\varphi}{2}\\right)}$ (chưa kể hệ số an toàn).'],
        steps: [
          { title: 'Tính các hàm lượng giác', html: '$\\cos ' + KT.fmtTex(p.phi) + '^\\circ = ' + KT.fmtTex(Math.cos(p.phi * r), 4) + '$; $\\sin\\dfrac{90^\\circ - ' + KT.fmtTex(p.phi) + '^\\circ}{2} = \\sin ' + KT.fmtTex((90 - p.phi) / 2, 1) + '^\\circ = ' + KT.fmtTex(Math.sin((90 - p.phi) / 2 * r), 4) + '$' },
          { title: 'Chiều sâu', html: '$H_{th} = \\dfrac{2\\cdot ' + KT.fmtTex(p.C) + '\\cdot ' + KT.fmtTex(Math.cos(p.phi * r), 4) + '}{' + KT.fmtTex(p.gamma) + '\\cdot ' + KT.fmtTex(Math.pow(Math.sin((90 - p.phi) / 2 * r), 2), 4) + '} = ' + KT.fmtTex(H, 3) + '$ m' }
        ],
        answers: [{ key: 'H', label: 'Chiều sâu đào thẳng đứng H_th', unit: 'm', value: H, digits: 3 }],
        note: 'Công thức chưa kể hệ số an toàn; khi thi công giá trị sử dụng không được lớn hơn Bảng 2 (1 / 1,25 / 1,5 / 2 m tùy loại đất). Công thức có hệ số an toàn K và tải q: xem bài T4 Chương 3.'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 2. TÍNH KHỐI LƯỢNG CÔNG TÁC ĐẤT
     =================================================================== */
  {
    id: 'c2-q1', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.5',
    question: 'Khi có công nhân làm việc dưới đáy móng, khoảng cách tối thiểu giữa kết cấu móng và vách hố móng phải:',
    options: [
      { text: 'Lớn hơn 0,3 m', correct: false, explain: '0,3 m là khoảng cách tối thiểu từ chân mái dốc đến chân kết cấu móng.' },
      { text: 'Lớn hơn 0,7 m', correct: true, explain: 'Đúng theo slide Ch2 (dẫn TCVN 4447).' },
      { text: 'Từ 1 đến 1,5 m', correct: false, explain: '1 – 1,5 m là khoảng lưu thông khi hố móng lớn thi công bằng máy.' },
      { text: 'Bằng 0,1 m mỗi phía', correct: false, explain: '0,1 m là phần bê tông lót mở rộng về mỗi phía.' }
    ]
  },
  {
    id: 'c2-q2', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.5',
    question: 'Nếu hố móng có mái dốc thì khoảng cách giữa chân mái dốc và chân kết cấu móng ít nhất là:',
    options: [
      { text: '0,1 m', correct: false, explain: '0,1 m là phần bê tông lót mở rộng.' },
      { text: '0,2 m', correct: false, explain: '0,2 m là phần tăng thêm để đặt ván khuôn, neo giằng.' },
      { text: '0,3 m', correct: true, explain: 'Đúng.' },
      { text: '0,7 m', correct: false, explain: '0,7 m áp dụng khi có công nhân làm việc dưới đáy móng.' }
    ]
  },
  {
    id: 'c2-q3', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.5',
    question: 'Hố móng lớn và rất lớn thi công bằng máy thì khoảng lưu thông phải lấy rộng hơn kích thước công trình:',
    options: [
      { text: '0,3 – 0,5 m', correct: false, explain: 'Không đúng.' },
      { text: '0,7 m', correct: false, explain: '0,7 m là khi có công nhân làm việc dưới đáy móng.' },
      { text: '1 – 1,5 m', correct: true, explain: 'Đúng theo slide.' },
      { text: '2 – 3 m', correct: false, explain: 'Slide không ghi giá trị này.' }
    ]
  },
  {
    id: 'c2-q4', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.10',
    question: 'Thể tích hố móng có đáy dưới a × b, đáy trên c × d, chiều sâu H được tính theo:',
    options: [
      { text: 'V = H/6·[ab + (a + c)(b + d) + cd]', correct: true, explain: 'Đúng: công thức khối lăng trụ cụt, a đi với c, b đi với d.' },
      { text: 'V = H/2·(ab + cd)', correct: false, explain: 'Đây là công thức trung bình hai đáy, cho kết quả lớn hơn thực tế.' },
      { text: 'V = H/6·[ab + (a + d)(b + c) + cd]', correct: false, explain: 'Sai cặp kích thước: chiều dài a đi với c, chiều rộng b đi với d.' },
      { text: 'V = H/3·[ab + cd + √(ab·cd)]', correct: false, explain: 'Đây là công thức hình chóp cụt đồng dạng, slide không dùng.' }
    ]
  },
  {
    id: 'c2-q5', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.9',
    question: 'Khi lập công thức thể tích hố móng, hình khối được chia thành:',
    options: [
      { text: '4 khối: V = V1 + V2 + V3 + V4', correct: false, explain: 'Thiếu: có 2 khối V2, 2 khối V3 và 4 khối V4.' },
      { text: '9 khối: V = V1 + 2V2 + 2V3 + 4V4', correct: true, explain: 'Đúng.' },
      { text: '6 khối: V = 2V1 + 2V2 + 2V3', correct: false, explain: 'Không đúng.' },
      { text: '5 khối: V = V1 + 4V4', correct: false, explain: 'Thiếu các khối lăng trụ cạnh V2, V3.' }
    ]
  },
  {
    id: 'c2-q6', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.10',
    question: 'Công thức V = H/6·[ab + (a + c)(b + d) + cd] càng chính xác khi:',
    options: [
      { text: 'Hai đáy hố móng song song', correct: true, explain: 'Đúng theo slide.' },
      { text: 'Hố móng càng sâu', correct: false, explain: 'Chiều sâu không quyết định độ chính xác.' },
      { text: 'Đáy hố móng hình vuông', correct: false, explain: 'Không phải điều kiện của công thức.' },
      { text: 'Mái dốc thẳng đứng', correct: false, explain: 'Khi mái thẳng đứng hố là hình hộp, nhưng đó không phải điều kiện slide nêu.' }
    ]
  },
  {
    id: 'c2-q7', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.14',
    question: 'Công thức gần đúng V = (F1 + F2)/2 · l cho công trình chạy dài chỉ nên áp dụng khi:',
    options: [
      { text: 'l < 50 m và |H1 − H2| ≤ 0,5 m', correct: true, explain: 'Đúng điều kiện ghi trong slide.' },
      { text: 'l > 50 m và |H1 − H2| > 0,5 m', correct: false, explain: 'Đây là điều kiện dùng công thức chính xác hơn.' },
      { text: 'Mọi trường hợp', correct: false, explain: 'Công thức gần đúng có điều kiện áp dụng.' },
      { text: 'Chỉ khi mặt đất tuyệt đối bằng phẳng', correct: false, explain: 'Slide không yêu cầu; chỉ giới hạn chiều dài và chênh cao.' }
    ]
  },
  {
    id: 'c2-q8', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.13',
    question: 'Với V1 = (F1 + F2)/2 · l và V2 = Ftb · l, thể tích đúng V thỏa mãn:',
    options: [
      { text: 'V > V1 > V2', correct: false, explain: 'V1 là cận trên của V.' },
      { text: 'V1 > V > V2', correct: true, explain: 'Slide ghi: thể tích đúng V1 > V > V2.' },
      { text: 'V2 > V > V1', correct: false, explain: 'Ngược chiều.' },
      { text: 'V = V1 = V2', correct: false, explain: 'Hai công thức cho kết quả khác nhau.' }
    ]
  },
  {
    id: 'c2-q9', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.16',
    question: 'Công thức chính xác hơn cho công trình chạy dài là:',
    options: [
      { text: 'V = [(F1 + F2)/2 − (h − h′)²m/6]·l', correct: true, explain: 'Đúng (khi m1 = m2 = m).' },
      { text: 'V = [(F1 + F2)/2 + (h − h′)²m/6]·l', correct: false, explain: 'Sai dấu: số hạng hiệu chỉnh bị trừ khi xuất phát từ (F1 + F2)/2 vì (F1 + F2)/2·l là cận trên.' },
      { text: 'V = Ftb·l', correct: false, explain: 'Đây là công thức gần đúng (cận dưới).' },
      { text: 'V = (F1 + F2)·l', correct: false, explain: 'Thiếu chia 2.' }
    ]
  },
  {
    id: 'c2-q10', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.4',
    question: 'Mặt cắt ngang kênh đáy rộng b, mái dốc m, chiều sâu hai bên h1, h2 (mặt đất không phẳng) có diện tích:',
    options: [
      { text: 'F = (h1 + h2)/2·(b + mh1 + mh2) − (mh1² + mh2²)/2', correct: true, explain: 'Đúng: hình thang ABCD trừ hai tam giác F1, F2.' },
      { text: 'F = (h1 + h2)/2·(2b + mh1 + mh2) − (mh1² + mh2²)/2', correct: false, explain: 'Đáy hình thang ABCD là mh1 + b + mh2, không phải 2b.' },
      { text: 'F = (h1 + h2)/2·(b + mh1 + mh2)', correct: false, explain: 'Quên trừ hai tam giác F1, F2.' },
      { text: 'F = b·(h1 + h2)/2', correct: false, explain: 'Bỏ qua phần mái dốc.' }
    ]
  },
  {
    id: 'c2-q11', chapter: 2, type: 'mcq', source: 'Slide Ch2 tr.11',
    question: 'Để tính khối lượng công trình chạy dài trên mặt đất không bằng phẳng chính xác hơn, cần:',
    options: [
      { text: 'Chia công trình thành các đoạn mà chiều cao trong mỗi đoạn thay đổi không đáng kể', correct: true, explain: 'Đúng; chia càng nhỏ kết quả càng chính xác.' },
      { text: 'Lấy chiều cao lớn nhất cho cả tuyến', correct: false, explain: 'Cho kết quả lớn hơn thực tế.' },
      { text: 'Lấy chiều dài tuyến nhân với mặt cắt đầu tiên', correct: false, explain: 'Bỏ qua sự thay đổi chiều cao.' },
      { text: 'Dùng công thức hố móng V = H/6·[...]', correct: false, explain: 'Công thức đó dành cho công trình tập trung.' }
    ]
  },
  {
    id: 'c2-o1', chapter: 2, type: 'order', source: 'Slide Ch2 tr.9',
    question: 'Sắp xếp đúng trình tự lập công thức thể tích hố móng:',
    steps: [
      'Đo các kích thước a, b, c, d, H',
      'Từ 4 đỉnh đáy nhỏ dựng 4 đường vuông góc với đáy lớn, cắt đáy trên tại A′, B′, C′, D′',
      'Qua các cạnh đáy nhỏ dựng 4 mặt phẳng vuông góc với đáy trên, chia khối thành 9 hình nhỏ',
      'Tính V = V1 + 2V2 + 2V3 + 4V4 và rút gọn'
    ],
    explain: 'Theo trình tự trình bày ở slide Ch2 tr.9.'
  },
  {
    id: 'c2-o2', chapter: 2, type: 'order', source: 'Slide Ch2 tr.5; File giải đề Câu 1',
    question: 'Sắp xếp trình tự xác định kích thước và khối lượng hố đào móng:',
    steps: [
      'Xác định chiều sâu hố đào H = h + 0,1 m (lớp bê tông lót)',
      'Xác định kích thước đáy hố a, b từ kích thước móng cộng phần mở rộng (lót, ván khuôn, lối đi)',
      'Tra hệ số mái dốc m theo loại đất và chiều sâu',
      'Tính kích thước miệng hố c = a + 2mH, d = b + 2mH',
      'Tính thể tích V = H/6·[ab + (a + c)(b + d) + cd]'
    ],
    explain: 'Phải có chiều sâu H và kích thước đáy trước, rồi mới suy ra miệng hố và thể tích.'
  },
  {
    id: 'c2-e1', chapter: 2, type: 'essay', source: 'Slide Ch2 tr.5–10; File giải đề Câu 1',
    question: 'Xét hố đào dạng tập trung để thi công móng (chiều sâu trung bình < 2,5 m): a) Cách xác định kích thước hố đào, nguyên tắc tính khối lượng; b) Tính khối lượng đất đào.',
    answer: '<ol type="a"><li><b>Kích thước:</b> H = h + 0,1 (lót); a = a_m + 2·0,1 + 0,2; b = b_m + 2·0,1 + 0,2; tăng thêm nếu có người làm việc dưới đáy (> 0,7 m), có mái dốc (chân mái cách chân móng ≥ 0,3 m), hố lớn đào máy (1 – 1,5 m); hệ số mái m tra theo loại đất và chiều sâu; miệng hố c = a + 2mH, d = b + 2mH. <b>Nguyên tắc:</b> dùng công thức hình học không gian; hình phức tạp thì chia nhỏ rồi cộng.</li><li><b>Khối lượng:</b> chia 9 khối, V = V1 + 2V2 + 2V3 + 4V4 với V1 = abH, V2 = Ha(d − b)/4, V3 = Hb(c − a)/4, V4 = H(c − a)(d − b)/12, suy ra V = H/6·[ab + (a + c)(b + d) + cd]. Vẽ hình mặt bằng và mặt cắt.</li></ol>'
  },
  {
    id: 'c2-e2', chapter: 2, type: 'essay', source: 'Slide Ch2 tr.3–4, 11–16; File giải đề Câu 1',
    question: 'Xét hố đào dạng tuyến (đào kênh mương) sâu 2 – 3 m: trình bày cách xác định kích thước và tính khối lượng đất đào.',
    answer: '<ul><li>Kích thước: đáy b, miệng a = b + 2mh (mặt đất phẳng), chiều dài L, chiều sâu h lấy theo cốt tự nhiên và cốt đáy trên bản vẽ, hệ số mái m.</li><li>Mặt đất không phẳng: F = (h1 + h2)/2·(b + mh1 + mh2) − (mh1² + mh2²)/2.</li><li>Chia tuyến thành các đoạn; mỗi đoạn: V = (F1 + F2)/2·l hoặc V = Ftb·l khi l < 50 m và |H1 − H2| ≤ 0,5 m; nếu không thì V = [(F1 + F2)/2 − (h − h′)²m/6]·l.</li><li>Cộng V = ΣVi.</li></ul>'
  },
  {
    id: 'c2-t1', chapter: 2, type: 'calc', code: 'T1', source: 'Slide Ch2 tr.10; File giải đề Đề 6',
    title: 'Kích thước miệng hố và thể tích hố đào có mái dốc',
    params: { a: 20, b: 60, H: 2, m: 0.5 },
    random: function () {
      return {
        a: KT.rand(6, 40, 1),
        b: KT.rand(10, 70, 1),
        H: KT.rand(1.2, 4, 0.1),
        m: KT.pick([0.25, 0.5, 0.67, 0.75, 1])
      };
    },
    solve: function (p) {
      var c = p.a + 2 * p.m * p.H;
      var d = p.b + 2 * p.m * p.H;
      var V = p.H / 6 * (p.a * p.b + (p.a + c) * (p.b + d) + c * d);
      return {
        statement: '<p>Cho hố đào có mái dốc, đáy hình chữ nhật kích thước a × b = ' + KT.fmt(p.a) + ' m × ' + KT.fmt(p.b) + ' m, chiều sâu H = ' + KT.fmt(p.H) + ' m, độ dốc mái đất i = 1:' + KT.fmt(p.m) + '. Xác định kích thước miệng hố và tính thể tích đất đào.</p>',
        given: [['a', KT.fmt(p.a) + ' m'], ['b', KT.fmt(p.b) + ' m'], ['H', KT.fmt(p.H) + ' m'], ['m', KT.fmt(p.m)]],
        hints: [
          'Mỗi bên miệng hố rộng thêm $mH$: $c = a + 2mH$, $d = b + 2mH$.',
          'Thể tích: $V = \\frac{H}{6}[ab + (a+c)(b+d) + cd]$.'
        ],
        steps: [
          { title: 'Kích thước miệng hố', html: '$c = a + 2mH = ' + KT.fmtTex(p.a) + ' + 2 \\cdot ' + KT.fmtTex(p.m) + ' \\cdot ' + KT.fmtTex(p.H) + ' = ' + KT.fmtTex(c, 3) + '$ m<br>$d = b + 2mH = ' + KT.fmtTex(p.b) + ' + 2 \\cdot ' + KT.fmtTex(p.m) + ' \\cdot ' + KT.fmtTex(p.H) + ' = ' + KT.fmtTex(d, 3) + '$ m' },
          { title: 'Thể tích đất đào', html: '$V = \\frac{' + KT.fmtTex(p.H) + '}{6}[' + KT.fmtTex(p.a) + ' \\cdot ' + KT.fmtTex(p.b) + ' + (' + KT.fmtTex(p.a) + ' + ' + KT.fmtTex(c, 3) + ')(' + KT.fmtTex(p.b) + ' + ' + KT.fmtTex(d, 3) + ') + ' + KT.fmtTex(c, 3) + ' \\cdot ' + KT.fmtTex(d, 3) + '] = ' + KT.fmtTex(V, 2) + '$ m³' }
        ],
        answers: [
          { key: 'c', label: 'Chiều dài miệng hố c', unit: 'm', value: c, digits: 3 },
          { key: 'd', label: 'Chiều rộng miệng hố d', unit: 'm', value: d, digits: 3 },
          { key: 'V', label: 'Thể tích đất đào V', unit: 'm³', value: V, digits: 2 }
        ],
        note: 'Thể tích ở trạng thái nguyên thổ. Với số liệu đề gốc (Đề 6) kết quả là ≈ 2562,7 m³; lời giải mẫu trong file giải đề ghi 256,7 m³ là nhầm dấu phẩy.'
      };
    }
  },
  {
    id: 'c2-t1b', chapter: 2, type: 'calc', code: 'T1', source: 'Slide Ch2 tr.5, tr.10; File giải đề Câu 1',
    title: 'Hố đào móng đơn: từ kích thước móng đến thể tích đất đào',
    params: { am: 2.4, bm: 3.2, h: 1.8, m: 0.67, nguoi: 0 },
    random: function () {
      return {
        am: KT.rand(1.2, 4, 0.1),
        bm: KT.rand(1.5, 5, 0.1),
        h: KT.rand(1.2, 2.4, 0.1),
        m: KT.pick([0.25, 0.5, 0.67, 0.75]),
        nguoi: KT.pick([0, 1])
      };
    },
    solve: function (p) {
      var H = p.h + 0.1;
      var mr = p.nguoi ? 2 * 0.7 : 2 * 0.1 + 0.2;
      var a = p.am + mr;
      var b = p.bm + mr;
      var c = a + 2 * p.m * H;
      var d = b + 2 * p.m * H;
      var V = H / 6 * (a * b + (a + c) * (b + d) + c * d);
      var moRong = p.nguoi
        ? 'Có công nhân làm việc dưới đáy: khoảng cách từ kết cấu móng đến vách hố lấy 0,7 m mỗi bên (giá trị tối thiểu theo slide).'
        : 'Mở rộng 0,1 m bê tông lót về 2 phía và 0,2 m để đặt ván khuôn, neo giằng.';
      return {
        statement: '<p>Móng đơn BTCT có kích thước đáy ' + KT.fmt(p.am) + ' m × ' + KT.fmt(p.bm) + ' m, chiều sâu chôn móng h = ' + KT.fmt(p.h) + ' m (tính đến đáy móng), lớp bê tông lót dày 0,1 m. Hệ số mái dốc m = ' + KT.fmt(p.m) + '. ' + (p.nguoi ? 'Có công nhân làm việc dưới đáy hố móng.' : 'Không có công nhân làm việc dưới đáy hố móng.') + ' Xác định chiều sâu hố đào, kích thước đáy, miệng hố và thể tích đất đào.</p>',
        given: [['a_m', KT.fmt(p.am) + ' m'], ['b_m', KT.fmt(p.bm) + ' m'], ['h', KT.fmt(p.h) + ' m'], ['m', KT.fmt(p.m)]],
        hints: [
          'Chiều sâu hố đào: $H = h + 0{,}1$ (bê tông lót).',
          p.nguoi ? 'Có người làm việc dưới đáy: $a = a_m + 2\\cdot 0{,}7$.' : 'Kích thước đáy: $a = a_m + 2\\cdot 0{,}1 + 0{,}2$.',
          '$c = a + 2mH$; $V = \\frac{H}{6}[ab + (a+c)(b+d) + cd]$.'
        ],
        steps: [
          { title: 'Chiều sâu hố đào', html: '$H = ' + KT.fmtTex(p.h) + ' + 0{,}1 = ' + KT.fmtTex(H, 2) + '$ m' },
          { title: 'Kích thước đáy hố', html: moRong + '<br>$a = ' + KT.fmtTex(p.am) + ' + ' + KT.fmtTex(mr, 2) + ' = ' + KT.fmtTex(a, 2) + '$ m; $b = ' + KT.fmtTex(p.bm) + ' + ' + KT.fmtTex(mr, 2) + ' = ' + KT.fmtTex(b, 2) + '$ m' },
          { title: 'Kích thước miệng hố', html: '$c = ' + KT.fmtTex(a, 2) + ' + 2\\cdot ' + KT.fmtTex(p.m) + '\\cdot ' + KT.fmtTex(H, 2) + ' = ' + KT.fmtTex(c, 3) + '$ m; $d = ' + KT.fmtTex(b, 2) + ' + 2\\cdot ' + KT.fmtTex(p.m) + '\\cdot ' + KT.fmtTex(H, 2) + ' = ' + KT.fmtTex(d, 3) + '$ m' },
          { title: 'Thể tích', html: '$V = \\frac{' + KT.fmtTex(H, 2) + '}{6}[' + KT.fmtTex(a, 2) + '\\cdot ' + KT.fmtTex(b, 2) + ' + (' + KT.fmtTex(a, 2) + ' + ' + KT.fmtTex(c, 3) + ')(' + KT.fmtTex(b, 2) + ' + ' + KT.fmtTex(d, 3) + ') + ' + KT.fmtTex(c, 3) + '\\cdot ' + KT.fmtTex(d, 3) + '] = ' + KT.fmtTex(V, 3) + '$ m³' }
        ],
        answers: [
          { key: 'H', label: 'Chiều sâu hố đào H', unit: 'm', value: H, digits: 2 },
          { key: 'a', label: 'Chiều dài đáy hố a', unit: 'm', value: a, digits: 2 },
          { key: 'c', label: 'Chiều dài miệng hố c', unit: 'm', value: c, digits: 3 },
          { key: 'V', label: 'Thể tích đất đào V', unit: 'm³', value: V, digits: 3 }
        ],
        note: 'Phần mở rộng đáy theo slide Ch2 tr.5. Với móng có mái dốc cần kiểm tra thêm chân mái cách chân kết cấu móng ≥ 0,3 m.'
      };
    }
  },
  {
    id: 'c2-t2', chapter: 2, type: 'calc', code: 'T2', source: 'Slide Ch1 tr.8, Ch2 tr.10; File giải đề Đề 12',
    title: 'Thể tích hố đào và số xe ben cần thuê',
    params: { a: 20, b: 30, H: 2, m: 1, Vx: 5, rho: 0.1, T: 35, gio: 8 },
    random: function () {
      return {
        a: KT.rand(10, 40, 1), b: KT.rand(15, 60, 1), H: KT.rand(1.5, 3.5, 0.1),
        m: KT.pick([0.5, 0.67, 0.75, 1]), Vx: KT.pick([5, 7, 10, 12]),
        rho: KT.pick([0.1, 0.15, 0.2, 0.25, 0.3]), T: KT.rand(20, 45, 1), gio: 8
      };
    },
    solve: function (p) {
      var c = p.a + 2 * p.m * p.H, d = p.b + 2 * p.m * p.H;
      var V0 = p.H / 6 * (p.a * p.b + (p.a + c) * (p.b + d) + c * d);
      var V = V0 * (1 + p.rho);
      var chuyen = Math.ceil(V / p.Vx - 1e-9);
      var moiXe = Math.floor(p.gio * 60 / p.T + 1e-9);
      var soXe = Math.ceil(chuyen / moiXe - 1e-9);
      return {
        statement: '<p>Hố đào đáy chữ nhật ' + KT.fmt(p.a) + ' m × ' + KT.fmt(p.b) + ' m, sâu H = ' + KT.fmt(p.H) + ' m, độ dốc mái 1:' + KT.fmt(p.m) + '. Toàn bộ đất đào được chở đi bằng xe ben thể tích thùng ' + KT.fmt(p.Vx) + ' m³. Độ tơi xốp ban đầu ρ₀ = ' + KT.fmt(p.rho * 100) + '%. Chu kỳ một vòng xe T = ' + KT.fmt(p.T) + ' phút (gồm đổ đất lên xe, đi, xả đất, quay về). Đất được chở liên tục trong ' + KT.fmt(p.gio) + ' h. Tính thể tích đất đào, thể tích đất tơi và số xe cần thuê để chở hết trong ' + KT.fmt(p.gio) + ' h.</p>',
        given: [['a \\times b', KT.fmt(p.a) + ' × ' + KT.fmt(p.b) + ' m'], ['H', KT.fmt(p.H) + ' m'], ['m', KT.fmt(p.m)], ['V_{xe}', KT.fmt(p.Vx) + ' m³'], ['\\rho_0', KT.fmt(p.rho * 100) + '%'], ['T', KT.fmt(p.T) + ' phút']],
        hints: [
          'Thể tích nguyên thổ theo công thức hố móng; thể tích đất tơi $V = V_0(1 + \\rho_0)$.',
          'Số chuyến $= V / V_{xe}$ (làm tròn lên); mỗi xe chạy được $8\\cdot 60 / T$ chuyến (làm tròn xuống).',
          'Số xe = số chuyến / số chuyến mỗi xe (làm tròn lên).'
        ],
        steps: [
          { title: 'Miệng hố và thể tích nguyên thổ', html: '$c = ' + KT.fmtTex(c, 2) + '$ m, $d = ' + KT.fmtTex(d, 2) + '$ m<br>$V_0 = \\frac{' + KT.fmtTex(p.H) + '}{6}[' + KT.fmtTex(p.a) + '\\cdot ' + KT.fmtTex(p.b) + ' + (' + KT.fmtTex(p.a) + ' + ' + KT.fmtTex(c, 2) + ')(' + KT.fmtTex(p.b) + ' + ' + KT.fmtTex(d, 2) + ') + ' + KT.fmtTex(c, 2) + '\\cdot ' + KT.fmtTex(d, 2) + '] = ' + KT.fmtTex(V0, 2) + '$ m³' },
          { title: 'Thể tích đất tơi', html: '$V = ' + KT.fmtTex(V0, 2) + '\\cdot (1 + ' + KT.fmtTex(p.rho) + ') = ' + KT.fmtTex(V, 2) + '$ m³' },
          { title: 'Số chuyến xe', html: '$n_{\\text{chuyến}} = ' + KT.fmtTex(V, 2) + ' / ' + KT.fmtTex(p.Vx) + ' = ' + KT.fmtTex(V / p.Vx, 2) + ' \\Rightarrow ' + chuyen + '$ chuyến' },
          { title: 'Số chuyến một xe trong ca', html: '$' + p.gio + '\\cdot 60 / ' + KT.fmtTex(p.T) + ' = ' + KT.fmtTex(p.gio * 60 / p.T, 2) + ' \\Rightarrow ' + moiXe + '$ chuyến/xe' },
          { title: 'Số xe cần thuê', html: '$n_{xe} = ' + chuyen + ' / ' + moiXe + ' = ' + KT.fmtTex(chuyen / moiXe, 2) + ' \\Rightarrow ' + soXe + '$ xe' }
        ],
        answers: [
          { key: 'V0', label: 'Thể tích đất đào (nguyên thổ) V₀', unit: 'm³', value: V0, digits: 2 },
          { key: 'V', label: 'Thể tích đất tơi V', unit: 'm³', value: V, digits: 2 },
          { key: 'n', label: 'Số xe cần thuê', unit: 'xe', value: soXe, digits: 0 }
        ],
        note: 'Đề gốc (Đề 12) có hình dạng hố phức tạp theo hình vẽ; lời giải mẫu chưa tính số xe. Ở đây dùng hố chữ nhật, số xe tính bằng phép chia thông thường rồi làm tròn lên như ghi trong dàn ý.'
      };
    }
  },
  {
    id: 'c2-t3', chapter: 2, type: 'calc', code: 'T3', source: 'Slide Ch2 tr.4, 13–16; File giải đề Đề 4',
    title: 'Khối lượng đào một đoạn kênh trên mặt đất không phẳng',
    params: { b: 3, m: 1, h1: 2.0, h2: 2.6, h3: 2.8, h4: 3.4, l: 60 },
    random: function () {
      var h1 = KT.rand(1.5, 3, 0.1), h2 = KT.rand(1.5, 3, 0.1);
      return { b: KT.rand(1.5, 6, 0.5), m: KT.pick([0.5, 0.75, 1, 1.25]), h1: h1, h2: h2, h3: KT.round(h1 + KT.rand(-0.8, 1.2, 0.1), 1), h4: KT.round(h2 + KT.rand(-0.8, 1.2, 0.1), 1), l: KT.pick([20, 30, 40, 60, 80, 100]) };
    },
    solve: function (p) {
      function F(x, y) { return (x + y) / 2 * (p.b + p.m * x + p.m * y) - (p.m * x * x + p.m * y * y) / 2; }
      var F1 = F(p.h1, p.h2), F2 = F(p.h3, p.h4);
      var H1 = (p.h1 + p.h2) / 2, H2 = (p.h3 + p.h4) / 2;
      var Vg = (F1 + F2) / 2 * p.l;
      var Vc = ((F1 + F2) / 2 - Math.pow(H1 - H2, 2) * p.m / 6) * p.l;
      var ganDung = p.l < 50 && Math.abs(H1 - H2) <= 0.5;
      var V = ganDung ? Vg : Vc;
      return {
        statement: '<p>Đoạn kênh dài l = ' + KT.fmt(p.l) + ' m, đáy rộng b = ' + KT.fmt(p.b) + ' m, hệ số mái dốc m = ' + KT.fmt(p.m) + '. Mặt cắt đầu có chiều sâu hai bên h₁ = ' + KT.fmt(p.h1) + ' m, h₂ = ' + KT.fmt(p.h2) + ' m; mặt cắt cuối h₃ = ' + KT.fmt(p.h3) + ' m, h₄ = ' + KT.fmt(p.h4) + ' m. Tính diện tích hai mặt cắt và khối lượng đất đào của đoạn kênh (chọn công thức phù hợp).</p>',
        given: [['l', KT.fmt(p.l) + ' m'], ['b', KT.fmt(p.b) + ' m'], ['m', KT.fmt(p.m)], ['h_1; h_2', KT.fmt(p.h1) + '; ' + KT.fmt(p.h2) + ' m'], ['h_3; h_4', KT.fmt(p.h3) + '; ' + KT.fmt(p.h4) + ' m']],
        hints: [
          '$F = \\frac{h_1+h_2}{2}(b + mh_1 + mh_2) - \\frac{mh_1^2 + mh_2^2}{2}$',
          'Kiểm tra điều kiện: $l < 50$ m và $|H_1 - H_2| \\le 0{,}5$ m thì dùng $V = \\frac{F_1+F_2}{2}l$.',
          'Nếu không: $V = \\left[\\frac{F_1+F_2}{2} - \\frac{1}{6}(h-h\')^2 m\\right] l$.'
        ],
        steps: [
          { title: 'Diện tích mặt cắt đầu', html: '$F_1 = \\frac{' + KT.fmtTex(p.h1) + ' + ' + KT.fmtTex(p.h2) + '}{2}(' + KT.fmtTex(p.b) + ' + ' + KT.fmtTex(p.m) + '\\cdot ' + KT.fmtTex(p.h1) + ' + ' + KT.fmtTex(p.m) + '\\cdot ' + KT.fmtTex(p.h2) + ') - \\frac{' + KT.fmtTex(p.m) + '\\cdot ' + KT.fmtTex(p.h1) + '^2 + ' + KT.fmtTex(p.m) + '\\cdot ' + KT.fmtTex(p.h2) + '^2}{2} = ' + KT.fmtTex(F1, 3) + '$ m²' },
          { title: 'Diện tích mặt cắt cuối', html: '$F_2 = ' + KT.fmtTex(F2, 3) + '$ m² (tính tương tự với h₃, h₄)' },
          { title: 'Chọn công thức', html: '$H_1 = ' + KT.fmtTex(H1, 2) + '$ m, $H_2 = ' + KT.fmtTex(H2, 2) + '$ m, $|H_1 - H_2| = ' + KT.fmtTex(Math.abs(H1 - H2), 2) + '$ m, $l = ' + KT.fmtTex(p.l) + '$ m ⇒ ' + (ganDung ? 'thỏa điều kiện, dùng công thức gần đúng.' : 'không thỏa điều kiện công thức gần đúng, dùng công thức chính xác hơn.') },
          { title: 'Khối lượng đất đào', html: ganDung
            ? '$V = \\frac{' + KT.fmtTex(F1, 3) + ' + ' + KT.fmtTex(F2, 3) + '}{2}\\cdot ' + KT.fmtTex(p.l) + ' = ' + KT.fmtTex(V, 2) + '$ m³'
            : '$V = \\left[\\frac{' + KT.fmtTex(F1, 3) + ' + ' + KT.fmtTex(F2, 3) + '}{2} - \\frac{1}{6}(' + KT.fmtTex(H1, 2) + ' - ' + KT.fmtTex(H2, 2) + ')^2\\cdot ' + KT.fmtTex(p.m) + '\\right]\\cdot ' + KT.fmtTex(p.l) + ' = ' + KT.fmtTex(V, 2) + '$ m³' }
        ],
        answers: [
          { key: 'F1', label: 'Diện tích mặt cắt đầu F₁', unit: 'm²', value: F1, digits: 3 },
          { key: 'F2', label: 'Diện tích mặt cắt cuối F₂', unit: 'm²', value: F2, digits: 3 },
          { key: 'V', label: 'Khối lượng đất đào V', unit: 'm³', value: V, digits: 2 }
        ],
        note: 'Điều kiện chọn công thức theo slide Ch2 tr.14 và tr.16. Trường hợp l ≥ 50 m nhưng |H₁ − H₂| ≤ 0,5 m, hai công thức cho kết quả gần nhau; web dùng công thức chính xác hơn.'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 3. CÔNG TÁC CHUẨN BỊ
     =================================================================== */
  {
    id: 'c3-q1', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.2',
    question: 'Rễ cây không nằm trong khu vực móng, nền đắp cao 1 – 2,5 m thì xử lý gốc cây:',
    options: [
      { text: 'Bắt buộc nhổ toàn bộ gốc', correct: false, explain: 'Không cần nhổ gốc trong trường hợp này.' },
      { text: 'Không cần nhổ gốc nhưng phải cưa sát mặt đất', correct: true, explain: 'Đúng theo slide.' },
      { text: 'Để nguyên gốc cao không quá 0,2 m', correct: false, explain: 'Áp dụng khi nền đắp cao hơn 2,5 m.' },
      { text: 'Nổ mìn đánh gốc', correct: false, explain: 'Nổ mìn dùng cho gốc cây đường kính trên 50 cm.' }
    ]
  },
  {
    id: 'c3-q2', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.2',
    question: 'Nền đắp cao hơn 2,5 m thì có thể để nguyên gốc cây nếu gốc cây không cao quá:',
    options: [
      { text: '0,1 m', correct: false, explain: 'Không đúng.' },
      { text: '0,2 m', correct: true, explain: 'Đúng.' },
      { text: '0,5 m', correct: false, explain: '50 cm là ngưỡng đường kính gốc cây phải nổ mìn.' },
      { text: '1 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c3-q3', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.7',
    question: 'Kích thước rãnh thoát nước lộ thiên tiêu nước hố móng là:',
    options: [
      { text: 'Rộng 0,6 – 0,8 m, sâu 0,8 – 1 m', correct: true, explain: 'Đúng.' },
      { text: 'Rộng 1,5 m, sâu 1,5 – 3 m', correct: false, explain: 'Đây là kích thước hố thu nước (1,5 × 1,5 m, sâu 1,5 – 3 m).' },
      { text: 'Rộng 0,3 m, sâu 0,5 m', correct: false, explain: 'Không đúng.' },
      { text: 'Sâu 0,8 – 1 m, độ dốc 0,03 – 0,04, đáy cát sỏi', correct: false, explain: 'Đây là rãnh ngầm hạ mực nước ngầm.' }
    ]
  },
  {
    id: 'c3-q4', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.7',
    question: 'Đào rãnh lộ thiên tiêu nước KHÔNG phù hợp trong trường hợp nào?',
    options: [
      { text: 'Hố đào lớn, chiều sâu nhỏ', correct: false, explain: 'Đây là điều kiện áp dụng.' },
      { text: 'Mặt bằng rộng', correct: false, explain: 'Đây là điều kiện áp dụng.' },
      { text: 'Lưu lượng nước rất lớn', correct: true, explain: 'Đúng: rãnh lộ thiên áp dụng khi lưu lượng nước không lớn.' },
      { text: 'Thời gian thi công móng nhanh', correct: false, explain: 'Đây là điều kiện áp dụng.' }
    ]
  },
  {
    id: 'c3-q5', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.8',
    question: 'Hạ mực nước ngầm là hạ thấp cục bộ nước ngầm tới vị trí cách mặt (đáy) móng:',
    options: [
      { text: '0,1 – 0,3 m', correct: false, explain: 'Không đúng.' },
      { text: '0,5 – 1 m', correct: true, explain: 'Đúng: a = 0,5 – 1 m.' },
      { text: '1,5 – 2 m', correct: false, explain: 'Không đúng.' },
      { text: '3 – 5 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c3-q6', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.10',
    question: 'Lớp dễ thấm ở đáy rãnh ngầm hạ mực nước ngầm gồm:',
    options: [
      { text: '100% cát mịn', correct: false, explain: 'Không đúng.' },
      { text: '50% cát hạt to + 50% sỏi nhỏ', correct: true, explain: 'Đúng.' },
      { text: 'Đất sét', correct: false, explain: 'Đất sét đặt trên cùng để đất không rơi vào rãnh.' },
      { text: 'Vầng cỏ đánh mỏng', correct: false, explain: 'Vầng cỏ đặt phía trên lớp dễ thấm.' }
    ]
  },
  {
    id: 'c3-q7', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.9',
    question: 'Chiều dày lớp đất ướt trên mực nước ngầm do mao dẫn với cát mịn và đất cát pha là:',
    options: [
      { text: '0,1 m', correct: false, explain: 'Của đất sét pha, đất sét và hoàng thổ.' },
      { text: '0,3 m', correct: false, explain: 'Của cát thô, cát hạt trung và cát hạt nhỏ.' },
      { text: '0,5 m', correct: true, explain: 'Đúng.' },
      { text: '1,0 m', correct: false, explain: 'Không có trong bảng.' }
    ]
  },
  {
    id: 'c3-q8', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.11',
    question: 'Trong phương pháp giếng thấm, nước trong giếng được đưa ra ngoài bằng:',
    options: [
      { text: 'Bơm ly tâm', correct: true, explain: 'Đúng.' },
      { text: 'Tự chảy theo rãnh ngầm', correct: false, explain: 'Đó là rãnh ngầm.' },
      { text: 'Bơm chân không qua kim lọc', correct: false, explain: 'Đó là phương pháp ống kim lọc (theo giải đề).' },
      { text: 'Thùng gỗ', correct: false, explain: 'Thùng gỗ dùng để giữ vách giếng.' }
    ]
  },
  {
    id: 'c3-q9', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.12',
    question: 'Cọc định vị đơn bằng gỗ có tiết diện:',
    options: [
      { text: '40 × 40 × 1000', correct: true, explain: 'Đúng; hoặc dùng thép đường kính 20.' },
      { text: '20 × 20 × 500', correct: false, explain: 'Không đúng.' },
      { text: '60 × 80 × 1500', correct: false, explain: 'Không đúng.' },
      { text: '100 × 100 × 2000', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c3-q10', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.13',
    question: 'Giá ngựa thường được đặt cách cạnh ngoài (mép) công trình:',
    options: [
      { text: '0,4 – 0,6 m', correct: false, explain: 'Đây là khoảng cách giữa hai cột của giá ngựa.' },
      { text: '1,5 – 2 m', correct: true, explain: 'Đúng.' },
      { text: '3 – 5 m', correct: false, explain: 'Không đúng.' },
      { text: '0,2 – 0,3 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c3-q11', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.14',
    question: 'Nhược điểm của định vị bằng giá ngựa là:',
    options: [
      { text: 'Khó định vị, kém chính xác', correct: false, explain: 'Ngược lại, giá ngựa định vị dễ dàng và chính xác.' },
      { text: 'Hệ thống giá ngựa dài gây cản trở giao thông phục vụ thi công', correct: true, explain: 'Đúng.' },
      { text: 'Không dùng được cho nhiều trục', correct: false, explain: 'Giá ngựa làm dấu được nhiều tim trục.' },
      { text: 'Phải đánh dấu lên công trình lân cận', correct: false, explain: 'Đó là cách làm với công trình xây chen.' }
    ]
  },
  {
    id: 'c3-q12', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.17',
    question: 'Theo quy phạm, đất thịt, đất sét được đào thẳng đứng không cần gia cố khi chiều cao hố móng:',
    options: [
      { text: '≤ 1 m', correct: false, explain: 'Của đất cát lẫn sỏi sạn.' },
      { text: '≤ 1,25 m', correct: false, explain: 'Của đất pha cát.' },
      { text: '≤ 1,5 m', correct: true, explain: 'Đúng.' },
      { text: '≤ 2 m', correct: false, explain: 'Của đất thịt hoặc đất sét chắc.' }
    ]
  },
  {
    id: 'c3-q13', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.18',
    question: 'Trong công thức H_td = (1/γ)·[2C/(K·tg(45° − φ/2)) − q], hệ số an toàn K lấy bằng:',
    options: [
      { text: '1,1 – 1,3', correct: false, explain: 'Không đúng.' },
      { text: '1,5 – 2', correct: true, explain: 'Đúng.' },
      { text: '2,5 – 3', correct: false, explain: 'Không đúng.' },
      { text: '1', correct: false, explain: 'K = 1 nghĩa là không có hệ số an toàn.' }
    ]
  },
  {
    id: 'c3-q14', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.18',
    question: 'Khi chiều sâu hố đào H_đào > H_td thì:',
    options: [
      { text: 'Không cần gia cố', correct: false, explain: 'Chỉ khi H_đào ≤ H_td.' },
      { text: 'Phải gia cố (chống vách) hoặc đào giật cấp', correct: true, explain: 'Đúng.' },
      { text: 'Tăng hệ số an toàn K lên 3', correct: false, explain: 'Không phải biện pháp trong slide.' },
      { text: 'Hạ mực nước ngầm', correct: false, explain: 'Không giải quyết trực tiếp ổn định vách.' }
    ]
  },
  {
    id: 'c3-q15', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.19, 22, 23',
    question: 'Đất ẩm ướt, có bùn hay cát chảy, độ sâu đào 2 – 4 m thì nên chống vách bằng:',
    options: [
      { text: 'Ván ngang', correct: false, explain: 'Ván ngang dùng cho rãnh sâu 3 – 5 m, đất không có hoặc ít nước ngầm.' },
      { text: 'Ván dọc', correct: true, explain: 'Đúng.' },
      { text: 'Thanh giằng', correct: false, explain: 'Thanh giằng dùng khi hố sâu > 2 m, rộng, xung quanh còn đất rộng.' },
      { text: 'Không cần chống', correct: false, explain: 'Đất ướt, cát chảy dễ sụt lở.' }
    ]
  },
  {
    id: 'c3-q16', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.24',
    question: 'Khi chống vách bằng thanh giằng, khoảng cách B từ mép hố móng đến cọc giữ phải thỏa:',
    options: [
      { text: 'B > H·tgφ', correct: false, explain: 'Sai: phải chia cho tgφ.' },
      { text: 'B > H/tgφ', correct: true, explain: 'Đúng: cọc giữ phải nằm ngoài vùng trượt.' },
      { text: 'B = 0,7 – 1 m', correct: false, explain: '0,7 – 1 m là độ sâu đóng cọc đứng.' },
      { text: 'B > 2H', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c3-q17', chapter: 3, type: 'mcq', source: 'Slide Ch3 tr.21',
    question: 'Khi chống vách bằng ván ngang, mảng ván trên cùng phải cao hơn mặt đất khoảng:',
    options: [
      { text: '5 – 10 cm', correct: true, explain: 'Đúng.' },
      { text: '20 – 25 cm', correct: false, explain: '20 – 25 cm là chiều rộng tấm ván.' },
      { text: '0,5 – 1 m', correct: false, explain: '0,5 – 1 m là chiều sâu đào đợt đầu.' },
      { text: 'Bằng mặt đất', correct: false, explain: 'Phải cao hơn để ngăn đất, nước tràn vào.' }
    ]
  },
  {
    id: 'c3-o1', chapter: 3, type: 'order', source: 'Slide Ch3 tr.16',
    question: 'Sắp xếp đúng trình tự giác móng công trình:',
    steps: [
      'Chuẩn bị bản vẽ và dụng cụ cần thiết',
      'Dựa vào bản vẽ móng và tính chất đất xác định diện tích hố đào',
      'Kiểm tra vị trí các cọc mốc chuẩn đã bàn giao',
      'Từ trục định vị triển khai các đường tim móng',
      'Từ đường tim phát triển ra bốn đỉnh hố đào',
      'Rải vôi bột (hoặc sơn) theo chu vi hố đào',
      'Đặt cao độ chuẩn để kiểm tra cao trình hố đào'
    ],
    explain: 'Theo slide Ch3 tr.16.'
  },
  {
    id: 'c3-o2', chapter: 3, type: 'order', source: 'Slide Ch3 tr.21',
    question: 'Sắp xếp trình tự thi công chống vách bằng ván ngang:',
    steps: [
      'Đào hố móng xuống sâu 0,5 – 1 m',
      'Ép sát các mảng ván vào 2 bên vách, đỡ bằng thanh chống ngang hoặc xiên',
      'Đào được 1 thân ván thì hạ ván và cọc chống tới đó, dùng nẹp đứng tạm',
      'Đào hết chiều sâu, đặt nẹp đứng chạy suốt chiều sâu và chống bằng thanh văng',
      'Tháo các nẹp tạm thời'
    ],
    explain: 'Theo slide Ch3 tr.21.'
  },
  {
    id: 'c3-o3', chapter: 3, type: 'order', source: 'Slide Ch3 tr.24',
    question: 'Sắp xếp trình tự thi công chống vách bằng thanh giằng:',
    steps: [
      'Xác định phạm vi góc nội ma sát, khoảng cách B > H/tgφ',
      'Đào móng và chống đỡ ván như chống ván ngang',
      'Đạt độ sâu thiết kế, đóng cọc đứng sát hai vách ván sâu 0,7 – 1 m',
      'Đóng cọc giữ theo khoảng cách B',
      'Giằng cọc đứng vào cọc giữ bằng thanh giằng'
    ],
    explain: 'Theo slide Ch3 tr.24.'
  },
  {
    id: 'c3-o4', chapter: 3, type: 'order', source: 'Slide Ch3 tr.10',
    question: 'Sắp xếp các lớp cấu tạo rãnh ngầm từ dưới lên trên:',
    steps: [
      'Lớp dễ thấm: 50% cát hạt to + 50% sỏi nhỏ',
      'Vầng cỏ đánh mỏng',
      'Đất sét trên cùng'
    ],
    explain: 'Vầng cỏ giữ cho nước phía trên không thấm vào lớp dễ thấm; đất sét trên cùng không cho đất rơi vào rãnh.'
  },
  {
    id: 'c3-e1', chapter: 3, type: 'essay', source: 'Slide Ch3 tr.8–11; File giải đề Đề 18',
    question: 'Thi công hố đào tầng hầm sâu khoảng 5 m, mực nước ngầm ở độ sâu 3 m. a) Phân tích các giải pháp hạ mực nước ngầm; b) Chọn thiết bị (nêu điều kiện áp dụng); c) Nêu nguyên lý, cấu tạo, sơ đồ bố trí.',
    answer: '<ol type="a"><li>Rãnh ngầm (sâu 0,8 – 1 m, i = 0,03 – 0,04, lớp lọc 50% cát hạt to + 50% sỏi nhỏ; hợp lưu lượng nhỏ); giếng thấm (giếng quanh hố, thùng gỗ giữ vách, bơm ly tâm; hố nhỏ, hạ ≤ 4 – 5 m); ống giếng + bơm hút sâu (ống thép D = 200 – 450 mm, phần lọc 6 – 15 m; hạ sâu); ống kim lọc (giếng lọc nhỏ bố trí sát nhau quanh hố + máy bơm; hạ không sâu, nước nhiều, thi công dài).</li><li>Cần hạ khoảng 2 m + 0,5 – 1 m dưới đáy móng; lời giải mẫu chọn ống kim lọc vì chiều sâu hạ không lớn, lượng nước lớn.</li><li>Trình bày nguyên lý hút nước, cấu tạo kim lọc và sơ đồ bố trí theo chu vi hố móng; vẽ hình mực nước trước và sau khi hạ.</li></ol>'
  },
  {
    id: 'c3-e2', chapter: 3, type: 'essay', source: 'Slide Ch3 tr.17–24; File giải đề câu 6',
    question: 'Khi thi công công trình ngầm có chiều sâu hố đào H, trình bày các biện pháp chống vách đất.',
    answer: '<ul><li>Khi nào cần chống: xây chen phải đào thẳng đứng, hố sâu không mở rộng được, mực nước ngầm cao.</li><li>Kiểm tra H_td = (1/γ)[2C/(K·tg(45° − φ/2)) − q], K = 1,5 – 2; nếu H > H_td thì chống hoặc đào giật cấp.</li><li>Ván ngang (3 – 5 m, ít nước), ván dọc (đất ướt, cát chảy, 2 – 4 m), thanh giằng (> 2 m, hố rộng, B > H/tgφ). Vẽ hình, nêu vật liệu và trình tự thi công.</li></ul>'
  },
  {
    id: 'c3-t4', chapter: 3, type: 'calc', code: 'T4', source: 'Slide Ch3 tr.17–18',
    title: 'Chiều sâu đào thẳng đứng cho phép và kết luận có cần chống vách',
    params: { gamma: 1.8, C: 2.5, phi: 20, K: 1.5, q: 1.0, Hd: 2.5 },
    random: function () {
      return {
        gamma: KT.rand(1.6, 2.0, 0.05),
        C: KT.rand(1.5, 4, 0.1),
        phi: KT.rand(10, 30, 1),
        K: KT.pick([1.5, 1.6, 1.8, 2]),
        q: KT.rand(0, 1.5, 0.1),
        Hd: KT.rand(1.5, 4, 0.1)
      };
    },
    solve: function (p) {
      var r = Math.PI / 180;
      var tg = Math.tan((45 - p.phi / 2) * r);
      var Htd = (2 * p.C / (p.K * tg) - p.q) / p.gamma;
      var can = p.Hd > Htd;
      return {
        statement: '<p>Đất nền có γ = ' + KT.fmt(p.gamma) + ' T/m³, C = ' + KT.fmt(p.C) + ' T/m², φ = ' + KT.fmt(p.phi) + '°. Tải trọng đè trên mặt đất q = ' + KT.fmt(p.q) + ' T/m². Lấy hệ số an toàn K = ' + KT.fmt(p.K) + '. Tính chiều sâu tối đa cho phép đào thẳng đứng H_td. Hố cần đào sâu ' + KT.fmt(p.Hd) + ' m có phải chống vách không?</p>',
        given: [['\\gamma', KT.fmt(p.gamma) + ' T/m³'], ['C', KT.fmt(p.C) + ' T/m²'], ['\\varphi', KT.fmt(p.phi) + '°'], ['K', KT.fmt(p.K)], ['q', KT.fmt(p.q) + ' T/m²'], ['H_{\\text{đào}}', KT.fmt(p.Hd) + ' m']],
        hints: ['$H_{td} = \\frac{1}{\\gamma}\\left[\\frac{2C}{K\\cdot \\mathrm{tg}(45^\\circ - \\varphi/2)} - q\\right]$', 'So sánh: $H_{\\text{đào}} \\le H_{td}$ thì không cần chống.'],
        steps: [
          { title: 'Tính tg', html: '$\\mathrm{tg}\\left(45^\\circ - \\frac{' + KT.fmtTex(p.phi) + '^\\circ}{2}\\right) = \\mathrm{tg}\\,' + KT.fmtTex(45 - p.phi / 2, 1) + '^\\circ = ' + KT.fmtTex(tg, 4) + '$' },
          { title: 'Chiều sâu cho phép', html: '$H_{td} = \\frac{1}{' + KT.fmtTex(p.gamma) + '}\\left[\\frac{2\\cdot ' + KT.fmtTex(p.C) + '}{' + KT.fmtTex(p.K) + '\\cdot ' + KT.fmtTex(tg, 4) + '} - ' + KT.fmtTex(p.q) + '\\right] = ' + KT.fmtTex(Htd, 3) + '$ m' },
          { title: 'Kết luận', html: '$H_{\\text{đào}} = ' + KT.fmtTex(p.Hd) + (can ? ' > ' : ' \\le ') + KT.fmtTex(Htd, 3) + '$ ⇒ ' + (can ? '<b>phải chống vách</b> hoặc đào giật cấp.' : '<b>không cần chống vách</b>.') + ' Đối chiếu thêm giới hạn quy phạm theo loại đất (1 / 1,25 / 1,5 / 2 m).' }
        ],
        answers: [{ key: 'H', label: 'Chiều sâu cho phép H_td', unit: 'm', value: Htd, digits: 3 }],
        note: 'Công thức slide Ch3 tr.18. Nếu kết quả âm nghĩa là tải q quá lớn, không được đào thẳng đứng.'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 4. KỸ THUẬT THI CÔNG ĐÀO ĐẤT
     =================================================================== */
  {
    id: 'c4-q1', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.3',
    question: 'Đào thủ công hố móng sâu hơn 1,5 m và rộng nên đào theo cách:',
    options: [
      { text: 'Dùng cuốc, xẻng hất đất lên miệng hố', correct: false, explain: 'Cách này dùng cho hố sâu < 1,5 m và hẹp.' },
      { text: 'Đào theo bậc thang', correct: true, explain: 'Đúng: dễ bố trí nhân lực, dễ đảm bảo kích thước, dễ vận chuyển đất.' },
      { text: 'Đào rãnh thu nước trước rồi đào lan rộng', correct: false, explain: 'Cách này dùng khi có nước ngầm hoặc mùa mưa.' },
      { text: 'Đóng hàng cọc, tết phên nứa', correct: false, explain: 'Cách này dùng nơi cát trượt, bùn chảy.' }
    ]
  },
  {
    id: 'c4-q2', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.6',
    question: 'Hiện tượng cát chảy thường gặp khi:',
    options: [
      { text: 'Đào hố móng trong đất cát mịn có nước ngầm', correct: true, explain: 'Đúng: hạt cát di động dưới áp lực thủy động của nước.' },
      { text: 'Đào trong đất sét chắc', correct: false, explain: 'Đất sét chắc không có hiện tượng này.' },
      { text: 'Đắp đất cát khô', correct: false, explain: 'Không liên quan.' },
      { text: 'Đầm đất bằng đầm rung', correct: false, explain: 'Không liên quan.' }
    ]
  },
  {
    id: 'c4-q3', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.6',
    question: 'Khi lớp cát chảy mỏng, biện pháp thi công là:',
    options: [
      { text: 'Đóng ván cừ gỗ hoặc cừ thép xuyên qua lớp cát chảy tới lớp đất không thấm', correct: true, explain: 'Đúng: tạo hàng rào kín quanh hố đào.' },
      { text: 'Đào mái dốc m = 3 chống bằng phên nứa', correct: false, explain: 'Dùng cho lớp cát chảy khá dày khi không hạ nước ngầm.' },
      { text: 'Đào nhanh rồi đổ bê tông ngay', correct: false, explain: 'Slide không nêu.' },
      { text: 'Tưới nước cho cát chặt lại', correct: false, explain: 'Làm cát chảy mạnh hơn.' }
    ]
  },
  {
    id: 'c4-q4', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.7',
    question: 'Lớp cát chảy khá dày mà không hạ mực nước ngầm thì cho mái dốc có độ thoải:',
    options: [
      { text: 'm = 0,5', correct: false, explain: 'Không đúng.' },
      { text: 'm = 1', correct: false, explain: 'Không đúng.' },
      { text: 'm = 3', correct: true, explain: 'Đúng; kết hợp chống bằng cọc tre, phên nứa, rơm rạ.' },
      { text: 'Đào thẳng đứng', correct: false, explain: 'Cát chảy không thể đào thẳng đứng.' }
    ]
  },
  {
    id: 'c4-q5', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.9',
    question: 'Máy đào gầu thuận đào được đất cấp:',
    options: [
      { text: 'I – II', correct: false, explain: 'Đó là phạm vi của máy đào gầu dây (và máy cạp).' },
      { text: 'II – IV', correct: true, explain: 'Đúng: tay cần ngắn, xúc thuận nên chắc khỏe.' },
      { text: 'I – III', correct: false, explain: 'Đó là phạm vi của máy ủi.' },
      { text: 'Chỉ đất cấp I', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c4-q6', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.9, tr.20',
    question: 'Đặc điểm "máy và phương tiện vận chuyển đều đứng ở cốt đáy hố đào" là của:',
    options: [
      { text: 'Máy đào gầu thuận', correct: true, explain: 'Đúng; phải làm đường cho máy và xe.' },
      { text: 'Máy đào gầu nghịch', correct: false, explain: 'Gầu nghịch: máy và xe đứng cùng cao trình trên miệng hố.' },
      { text: 'Máy đào gầu dây', correct: false, explain: 'Gầu dây đứng trên bờ, tay cần dài.' },
      { text: 'Máy cạp', correct: false, explain: 'Máy cạp vừa đào vừa chở.' }
    ]
  },
  {
    id: 'c4-q7', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.20',
    question: 'Máy đào gầu nghịch thích hợp đào:',
    options: [
      { text: 'Hố có H > 5 m, thể tích lớn', correct: false, explain: 'Đó là máy gầu thuận.' },
      { text: 'Hố móng nông h ≤ 4 m', correct: true, explain: 'Đúng.' },
      { text: 'Hố lớn, sâu, có nước ngầm, đất cấp I – II', correct: false, explain: 'Đó là máy gầu dây.' },
      { text: 'San nền diện rộng với cự ly 500 – 800 m', correct: false, explain: 'Đó là máy cạp.' }
    ]
  },
  {
    id: 'c4-q8', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.22',
    question: 'Máy đào gầu nghịch đào dọc (máy di chuyển lùi) được áp dụng cho hố móng có chiều rộng:',
    options: [
      { text: 'E ≤ 3 m', correct: true, explain: 'Đúng.' },
      { text: 'E > 3 m', correct: false, explain: 'E > 3 m thì đào ngang.' },
      { text: 'E > 5 m', correct: false, explain: 'Không đúng.' },
      { text: 'Bất kỳ', correct: false, explain: 'Có giới hạn chiều rộng.' }
    ]
  },
  {
    id: 'c4-q9', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.23',
    question: 'Phát biểu nào đúng về máy đào gầu dây?',
    options: [
      { text: 'Năng suất cao nhất trong các máy đào một gầu', correct: false, explain: 'Năng suất thấp hơn gầu thuận và gầu nghịch.' },
      { text: 'Đào được hố lớn, sâu, có nước ngầm, đất cấp I – II', correct: true, explain: 'Đúng; tay cần dài nên bán kính đổ đất lớn.' },
      { text: 'Chỉ đào được hố nông dưới 4 m', correct: false, explain: 'Đó là gầu nghịch.' },
      { text: 'Hệ số K₂ = 1', correct: false, explain: 'Gầu dây, gầu nghịch có K₂ < 1.' }
    ]
  },
  {
    id: 'c4-q10', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.15–16',
    question: 'So với đào dọc đổ sau, đào dọc đổ bên cho năng suất cao hơn vì:',
    options: [
      { text: 'Góc quay đổ đất nhỏ, máy chỉ quay khoảng 1/4 vòng', correct: true, explain: 'Đúng.' },
      { text: 'Xe chạy lùi trong rãnh', correct: false, explain: 'Đó là đặc điểm của đào dọc đổ sau, làm giảm năng suất.' },
      { text: 'Máy đứng ổn định hơn', correct: false, explain: 'Không phải lý do slide nêu.' },
      { text: 'Đào được đất cứng hơn', correct: false, explain: 'Không liên quan.' }
    ]
  },
  {
    id: 'c4-q11', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.18',
    question: 'Máy đào đứng dưới hố đổ đất lên xe đứng trên bờ. Chiều sâu khoang đào H_k phải bằng:',
    options: [
      { text: 'h_max − (h_xe + 0,8 m)', correct: true, explain: 'Đúng; 0,8 m là chiều cao dự trữ an toàn.' },
      { text: 'h_max + h_xe + 0,8 m', correct: false, explain: 'Sai dấu.' },
      { text: 'h_max − h_xe', correct: false, explain: 'Thiếu 0,8 m dự trữ an toàn.' },
      { text: 'R_max − 0,8 m', correct: false, explain: 'Nhầm bán kính với chiều cao.' }
    ]
  },
  {
    id: 'c4-q12', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.26',
    question: 'Trong công thức N_KT = 60·n·q·K₁·K₂/ρ₀ của máy đào, K₂ là:',
    options: [
      { text: 'Hệ số xúc đất (độ đầy vơi của gầu)', correct: false, explain: 'Đó là K₁.' },
      { text: 'Hệ số loại máy đào (gầu thuận = 1; gầu dây, gầu nghịch < 1)', correct: true, explain: 'Đúng.' },
      { text: 'Hệ số sử dụng thời gian', correct: false, explain: 'Đó là Kt trong năng suất thực.' },
      { text: 'Hệ số tơi của đất', correct: false, explain: 'Đó là ρ₀.' }
    ]
  },
  {
    id: 'c4-q13', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.28',
    question: 'Hệ số sử dụng thời gian Kt của máy đào một gầu là:',
    options: [
      { text: '0,5 – 0,6', correct: false, explain: 'Không đúng.' },
      { text: '0,8 – 0,85', correct: true, explain: 'Đúng.' },
      { text: '0,9 – 1,0', correct: false, explain: 'Không đúng.' },
      { text: '1,1 – 1,2', correct: false, explain: 'Hệ số sử dụng thời gian không lớn hơn 1.' }
    ]
  },
  {
    id: 'c4-q14', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.28',
    question: 'Biện pháp nào tăng năng suất máy đào một gầu?',
    options: [
      { text: 'Rút ngắn thời gian quay máy t₂, t₄', correct: true, explain: 'Đúng: giảm Tck để tăng n.' },
      { text: 'Tăng góc quay đổ đất', correct: false, explain: 'Làm tăng Tck, giảm năng suất.' },
      { text: 'Cho xe đứng phía sau máy', correct: false, explain: 'Đào đổ sau làm góc quay lớn, giảm năng suất.' },
      { text: 'Giảm hệ số xúc đất', correct: false, explain: 'Phải tăng hệ số xúc đất.' }
    ]
  },
  {
    id: 'c4-q15', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.29',
    question: 'Khoảng cách vận chuyển thích hợp của máy ủi là:',
    options: [
      { text: '30 – 50 m', correct: true, explain: 'Đúng theo slide.' },
      { text: '100 – 180 m', correct: false, explain: 'File giải đề ghi cự ly không quá 100 – 180 m; slide ghi cự ly thích hợp 30 – 50 m.' },
      { text: '500 – 800 m', correct: false, explain: 'Đó là cự ly tốt nhất của máy cạp.' },
      { text: '1500 – 3000 m', correct: false, explain: 'Đó là cự ly lớn nhất của máy cạp tự hành.' }
    ]
  },
  {
    id: 'c4-q16', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.29',
    question: 'Máy ủi có thể đắp nền đất cao:',
    options: [
      { text: '0,2 – 0,5 m', correct: false, explain: 'Không đúng.' },
      { text: '1 – 1,5 m', correct: true, explain: 'Đúng theo slide.' },
      { text: '3 – 5 m', correct: false, explain: 'Không đúng.' },
      { text: 'Không giới hạn', correct: false, explain: 'Có giới hạn.' }
    ]
  },
  {
    id: 'c4-q17', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.33',
    question: 'Máy ủi đào kiểu rãnh: mỗi rãnh sâu bao nhiêu và để lại bờ đất rộng bao nhiêu?',
    options: [
      { text: 'Sâu 0,6 – 1 m, bờ rộng 0,4 – 0,6 m', correct: true, explain: 'Đúng; rãnh rộng bằng chiều rộng lưỡi ủi.' },
      { text: 'Sâu 0,3 – 0,5 m, bờ rộng 1 m', correct: false, explain: '0,3 – 0,5 m là khoảng cách giữa các máy khi đào song hành.' },
      { text: 'Sâu 1,5 m, bờ rộng 0,2 m', correct: false, explain: 'Không đúng.' },
      { text: 'Sâu 0,12 – 0,32 m', correct: false, explain: 'Đó là chiều sâu cắt của máy cạp.' }
    ]
  },
  {
    id: 'c4-q18', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.36',
    question: 'Cự ly vận chuyển tốt nhất của máy cạp là:',
    options: [
      { text: '30 – 50 m', correct: false, explain: 'Đó là máy ủi.' },
      { text: '100 – 300 m', correct: false, explain: 'Không đúng.' },
      { text: '500 – 800 m', correct: true, explain: 'Đúng.' },
      { text: '2000 – 3000 m', correct: false, explain: 'Đó là cự ly lớn nhất của máy cạp tự hành lớn.' }
    ]
  },
  {
    id: 'c4-q19', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.38–39',
    question: 'Máy cạp cắt đất trong đất quá dính dùng sơ đồ:',
    options: [
      { text: 'Hình thang', correct: false, explain: 'Hình thang dùng cho đất cát không có lực dính.' },
      { text: 'Hình tam giác', correct: false, explain: 'Hình tam giác dùng cho đất dính.' },
      { text: 'Hình răng cưa', correct: true, explain: 'Đúng: phải nhấc lưỡi lên rồi hạ xuống (lắc lưỡi).' },
      { text: 'Hình elip', correct: false, explain: 'Elip là sơ đồ vận hành, không phải sơ đồ cắt đất.' }
    ]
  },
  {
    id: 'c4-q20', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.44',
    question: 'Chiều dài cạp đất thực tế của máy cạp bằng chiều dài cạp tính toán cộng thêm:',
    options: [
      { text: '0,2 m', correct: false, explain: 'Không đúng.' },
      { text: '0,5 m', correct: true, explain: 'Đúng: máy phải chạy thêm 0,5 m để gầu ăn sâu xuống.' },
      { text: '0,8 m', correct: false, explain: '0,8 m là chiều cao dự trữ an toàn khi máy đào đổ đất lên xe.' },
      { text: '1,0 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c4-q21', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.37',
    question: 'Cự ly vận chuyển trung bình 400 – 500 m thì chọn máy cạp dung tích:',
    options: [
      { text: 'q ≤ 3 m³', correct: false, explain: 'Cho L ≤ 300 m.' },
      { text: 'q = 6 – 8 m³', correct: true, explain: 'Đúng.' },
      { text: 'q > 10 m³', correct: false, explain: 'Cho L > 500 m.' },
      { text: 'q = 40 m³', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c4-q22', chapter: 4, type: 'mcq', source: 'Slide Ch4 tr.46',
    question: 'Biện pháp tăng năng suất máy cạp là cho máy vừa cạp vừa xuống dốc với độ dốc:',
    options: [
      { text: '1 – 2°', correct: false, explain: 'Không đúng.' },
      { text: '5 – 7°', correct: true, explain: 'Đúng.' },
      { text: '15 – 20°', correct: false, explain: 'Máy cạp không leo được dốc lớn.' },
      { text: '45°', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c4-o1', chapter: 4, type: 'order', source: 'Slide Ch4 tr.4',
    question: 'Sắp xếp trình tự đào đất thủ công khi có nước ngầm hay trong mùa mưa:',
    steps: [
      'Đào một rãnh thu nước vào một chỗ để bơm thoát đi',
      'Đào lan dần ra phía rộng hơn',
      'Tiến hành từng lớp đến khi đạt độ sâu thiết kế'
    ],
    explain: 'Phải thu nước trước để mặt đào khô ráo.'
  },
  {
    id: 'c4-o2', chapter: 4, type: 'order', source: 'Slide Ch4 tr.5',
    question: 'Sắp xếp trình tự đào đất nơi có cát trượt, đất bùn chảy:',
    steps: [
      'Chuẩn bị cọc tre/gỗ, phên nứa, rơm',
      'Đào rãnh nhỏ',
      'Đóng một hàng cọc, tết phên nứa và chèn rơm về phía sau',
      'Đào lớp đất thứ nhất sâu bằng độ sâu hàng rào vừa tạo',
      'Đào rãnh gần chân hàng rào đầu và làm hàng rào thứ hai, lặp lại đến độ sâu thiết kế'
    ],
    explain: 'Theo slide Ch4 tr.5.'
  },
  {
    id: 'c4-o3', chapter: 4, type: 'order', source: 'Slide Ch4 tr.36',
    question: 'Sắp xếp 4 giai đoạn làm việc của máy cạp:',
    steps: [
      'Cạp đất, chứa vào thùng công tác',
      'Di chuyển đến nơi đổ',
      'Rải đất',
      'Quay về vị trí đào'
    ],
    explain: 'Một chu kỳ máy cạp gồm 4 giai đoạn: cạp – chở – rải – về.'
  },
  {
    id: 'c4-e1', chapter: 4, type: 'essay', source: 'Slide Ch4 tr.9–28; File giải đề câu 7',
    question: 'Phân tích để chọn loại máy đào một gầu phù hợp cho một hố đào cụ thể (ví dụ hố móng độc lập, nông, có nước ngầm). Với máy đã chọn: nêu thông số kỹ thuật chính, kích thước khoang đào, sơ đồ đào, năng suất và chọn ô tô vận chuyển.',
    answer: '<ul><li>So sánh: gầu thuận (H > 5 m, đất II – IV, máy và xe ở đáy hố), gầu nghịch (hố nông ≤ 4 m, máy và xe cùng cao trình), gầu dây (hố lớn, sâu, có nước, đất I – II). Hố nông có nước ngầm: chọn gầu nghịch.</li><li>Thông số gầu nghịch: R_I, R_max, H_max; theo giải đề gầu phổ biến 0,15 – 0,5 m³, R₀ = 0,9R_max.</li><li>Sơ đồ: đào dọc (E ≤ 3 m, máy lùi), đào ngang (E > 3 m); hố rộng đào nhiều đường.</li><li>Năng suất: N_KT = 60·n·q·K₁·K₂/ρ₀, n = 60/Tck, Tck = t₁ + t₂ + t₃ + t₄ + t₀; N_T = N_KT·Z·Kt (Kt = 0,8 – 0,85).</li><li>Chọn ô tô theo Bảng 10 (trọng tải lớn nhất theo dung tích gầu) và Bảng 11 (theo cự ly vận chuyển); kiểm tra điều kiện đổ H_k = h_max − (h_xe + 0,8).</li></ul>'
  },
  {
    id: 'c4-e2', chapter: 4, type: 'essay', source: 'Slide Ch4 tr.29–34; File giải đề câu 8, Đề 13',
    question: 'San lấp mặt bằng khu nhà ở diện tích 20.000 m² (100 × 200 m), chiều sâu san lấp 1,5 m: chọn loại máy phù hợp, nêu thông số, sơ đồ di chuyển, giải pháp tăng năng suất và cách tính năng suất.',
    answer: '<ul><li>Chọn máy ủi: làm việc độc lập hoặc phối hợp; đất cấp I – III; đắp 1 – 1,5 m; cự ly thích hợp 30 – 50 m; hiệu quả khi lấp hố trũng, hào.</li><li>Sơ đồ: tiến lùi, tiến quay, đào bậc, số tám.</li><li>Tăng năng suất: đào kiểu rãnh (sâu 0,6 – 1 m, bờ 0,4 – 0,6 m), đào xuống dốc, lắp cánh bàn gạt, chạy lùi tránh quay đầu, đào song hành cách 0,3 – 0,5 m.</li><li>Năng suất: N_KT = 60·n·q·Kx·Ki, n = 60/Tck, Tck = l_d/v_d + l_vc/v_vc + (l_d + l_vc)/v₀ + t₀; N_TD = N_KT·Z·Kt.</li></ul>'
  },
  {
    id: 'c4-t6', chapter: 4, type: 'calc', code: 'T6', source: 'Slide Ch4 tr.13, 18, 26–28',
    title: 'Năng suất máy đào một gầu, chiều sâu khoang đào và trọng tải ô tô',
    params: { q: 0.65, K1: 0.9, K2: 1, rho: 1.2, t1: 8, t2: 6, t3: 3, t4: 5, t0: 2, Z: 8, Kt: 0.8, hmax: 5.5, hxe: 2.2 },
    random: function () {
      return {
        q: KT.pick([0.4, 0.5, 0.65, 1.0, 1.25, 1.6, 2.5]),
        K1: KT.rand(0.8, 1.0, 0.05),
        K2: KT.pick([1, 0.9, 0.85, 0.8]),
        rho: KT.rand(1.1, 1.3, 0.05),
        t1: KT.rand(6, 10, 1), t2: KT.rand(4, 8, 1), t3: KT.rand(2, 4, 1), t4: KT.rand(4, 7, 1), t0: KT.rand(1, 3, 1),
        Z: KT.pick([7, 8]), Kt: KT.pick([0.8, 0.85]),
        hmax: KT.rand(5, 7.5, 0.1), hxe: KT.rand(1.8, 2.6, 0.1)
      };
    },
    solve: function (p) {
      var Tck = p.t1 + p.t2 + p.t3 + p.t4 + p.t0;
      var n = 60 / Tck;
      var Nkt = 60 * n * p.q * p.K1 * p.K2 / p.rho;
      var Nt = Nkt * p.Z * p.Kt;
      var Hk = p.hmax - (p.hxe + 0.8);
      var tai = p.q <= 0.65 ? 4.5 : (p.q <= 1.6 ? 7 : (p.q <= 2.5 ? 12 : 18));
      var loai = p.K2 === 1 ? 'gầu thuận (K₂ = 1)' : 'gầu nghịch (K₂ = ' + KT.fmt(p.K2) + ')';
      return {
        statement: '<p>Máy đào ' + loai + ', dung tích gầu q = ' + KT.fmt(p.q) + ' m³, hệ số xúc đất K₁ = ' + KT.fmt(p.K1) + ', hệ số tơi ban đầu của đất ρ₀ = ' + KT.fmt(p.rho) + '. Thời gian đào t₁ = ' + p.t1 + ' s, quay đến chỗ đổ t₂ = ' + p.t2 + ' s, đổ t₃ = ' + p.t3 + ' s, quay về t₄ = ' + p.t4 + ' s, điều chỉnh t₀ = ' + p.t0 + ' s. Ca làm việc Z = ' + p.Z + ' h, hệ số sử dụng thời gian Kt = ' + KT.fmt(p.Kt) + '. Chiều cao đổ đất lớn nhất của máy h_max = ' + KT.fmt(p.hmax) + ' m, chiều cao miệng thùng xe h_xe = ' + KT.fmt(p.hxe) + ' m.<br>a) Tính năng suất kỹ thuật và năng suất thực (m³/ca).<br>b) Máy đứng dưới hố đổ đất lên xe đứng trên bờ: tính chiều sâu khoang đào H_k.<br>c) Tra Bảng 10 trọng tải lớn nhất của ô tô phục vụ.</p>',
        given: [['q', KT.fmt(p.q) + ' m³'], ['K_1', KT.fmt(p.K1)], ['K_2', KT.fmt(p.K2)], ['\\rho_0', KT.fmt(p.rho)], ['t_1..t_4, t_0', p.t1 + ', ' + p.t2 + ', ' + p.t3 + ', ' + p.t4 + ', ' + p.t0 + ' s'], ['Z', p.Z + ' h'], ['K_t', KT.fmt(p.Kt)], ['h_{max}', KT.fmt(p.hmax) + ' m'], ['h_{xe}', KT.fmt(p.hxe) + ' m']],
        hints: [
          '$T_{ck} = t_1 + t_2 + t_3 + t_4 + t_0$ (s); $n = 60/T_{ck}$ (lần/phút).',
          '$N_{KT} = 60\\,n\\,q\\,K_1K_2/\\rho_0$ (m³/h); $N_T = N_{KT}\\,Z\\,K_t$ (m³/ca).',
          '$H_k = h_{max} - (h_{xe} + 0{,}8)$; Bảng 10: gầu 0,4 – 0,65 → 4,5 T; 1 – 1,6 → 7 T; 2,5 → 12 T; 4,6 → 18 T.'
        ],
        steps: [
          { title: 'Chu kỳ và số chu kỳ', html: '$T_{ck} = ' + p.t1 + ' + ' + p.t2 + ' + ' + p.t3 + ' + ' + p.t4 + ' + ' + p.t0 + ' = ' + Tck + '$ s; $n = 60/' + Tck + ' = ' + KT.fmtTex(n, 3) + '$ lần/phút' },
          { title: 'Năng suất kỹ thuật', html: '$N_{KT} = 60\\cdot ' + KT.fmtTex(n, 3) + '\\cdot ' + KT.fmtTex(p.q) + '\\cdot ' + KT.fmtTex(p.K1) + '\\cdot ' + KT.fmtTex(p.K2) + '/' + KT.fmtTex(p.rho) + ' = ' + KT.fmtTex(Nkt, 2) + '$ m³/h' },
          { title: 'Năng suất thực', html: '$N_T = ' + KT.fmtTex(Nkt, 2) + '\\cdot ' + p.Z + '\\cdot ' + KT.fmtTex(p.Kt) + ' = ' + KT.fmtTex(Nt, 1) + '$ m³/ca' },
          { title: 'Chiều sâu khoang đào', html: '$H_k = ' + KT.fmtTex(p.hmax) + ' - (' + KT.fmtTex(p.hxe) + ' + 0{,}8) = ' + KT.fmtTex(Hk, 2) + '$ m' },
          { title: 'Trọng tải ô tô', html: 'Bảng 10 với gầu ' + KT.fmt(p.q) + ' m³: trọng tải lớn nhất <b>' + KT.fmt(tai) + ' tấn</b>. Chọn ô tô hợp lý theo cự ly vận chuyển ở Bảng 11.' }
        ],
        answers: [
          { key: 'Nkt', label: 'Năng suất kỹ thuật N_KT', unit: 'm³/h', value: Nkt, digits: 2 },
          { key: 'Nt', label: 'Năng suất thực N_T', unit: 'm³/ca', value: Nt, digits: 1 },
          { key: 'Hk', label: 'Chiều sâu khoang đào H_k', unit: 'm', value: Hk, digits: 2 },
          { key: 'tai', label: 'Trọng tải lớn nhất của ô tô (Bảng 10)', unit: 'tấn', value: tai, digits: 1 }
        ],
        note: 'ρ₀ trong công thức năng suất là hệ số tơi (> 1), bằng 1 + độ tơi xốp ban đầu. Hệ số K₁, K₂ không có dải số trong slide nên cho sẵn trong đề.'
      };
    }
  },
  {
    id: 'c4-t7', chapter: 4, type: 'calc', code: 'T7', source: 'Slide Ch4 tr.32; File giải đề Đề 13, câu 8',
    title: 'Năng suất máy ủi',
    params: { q: 2.5, Kx: 0.9, Ki: 1.0, ld: 10, lvc: 40, vd: 0.6, vvc: 1.0, v0: 1.5, t0: 20, Z: 8, Kt: 0.8 },
    random: function () {
      return {
        q: KT.rand(1.5, 4, 0.1), Kx: KT.rand(0.75, 0.95, 0.05), Ki: KT.pick([0.8, 0.9, 1.0, 1.1, 1.2]),
        ld: KT.rand(6, 15, 1), lvc: KT.rand(20, 50, 1), vd: KT.rand(0.5, 0.8, 0.05), vvc: KT.rand(0.8, 1.2, 0.05),
        v0: KT.rand(1.2, 2.0, 0.1), t0: KT.rand(10, 30, 1), Z: KT.pick([7, 8]), Kt: KT.pick([0.75, 0.8, 0.85])
      };
    },
    solve: function (p) {
      var Tck = p.ld / p.vd + p.lvc / p.vvc + (p.ld + p.lvc) / p.v0 + p.t0;
      var n = 60 / Tck;
      var Nkt = 60 * n * p.q * p.Kx * p.Ki;
      var Ntd = Nkt * p.Z * p.Kt;
      return {
        statement: '<p>Máy ủi có lượng đất tính toán trước bàn gạt q = ' + KT.fmt(p.q) + ' m³, hệ số xúc đất K_x = ' + KT.fmt(p.Kx) + ', hệ số độ dốc K_i = ' + KT.fmt(p.Ki) + '. Quãng đường đào l_d = ' + p.ld + ' m với v_d = ' + KT.fmt(p.vd) + ' m/s; quãng đường vận chuyển l_vc = ' + p.lvc + ' m với v_vc = ' + KT.fmt(p.vvc) + ' m/s; chạy về với v₀ = ' + KT.fmt(p.v0) + ' m/s; thời gian quay, cài số, nâng hạ bàn gạt t₀ = ' + p.t0 + ' s. Ca Z = ' + p.Z + ' h, Kt = ' + KT.fmt(p.Kt) + '. Tính chu kỳ, năng suất kỹ thuật và năng suất thực dụng.</p>',
        given: [['q', KT.fmt(p.q) + ' m³'], ['K_x; K_i', KT.fmt(p.Kx) + '; ' + KT.fmt(p.Ki)], ['l_d; l_{vc}', p.ld + '; ' + p.lvc + ' m'], ['v_d; v_{vc}; v_0', KT.fmt(p.vd) + '; ' + KT.fmt(p.vvc) + '; ' + KT.fmt(p.v0) + ' m/s'], ['t_0', p.t0 + ' s'], ['Z; K_t', p.Z + ' h; ' + KT.fmt(p.Kt)]],
        hints: [
          '$T_{ck} = \\frac{l_d}{v_d} + \\frac{l_{vc}}{v_{vc}} + \\frac{l_d + l_{vc}}{v_0} + t_0$ (s).',
          '$n = 60/T_{ck}$; $N_{KT} = 60\\,n\\,q\\,K_xK_i$ (m³/h); $N_{TD} = N_{KT}\\,Z\\,K_t$.'
        ],
        steps: [
          { title: 'Chu kỳ', html: '$T_{ck} = \\frac{' + p.ld + '}{' + KT.fmtTex(p.vd) + '} + \\frac{' + p.lvc + '}{' + KT.fmtTex(p.vvc) + '} + \\frac{' + (p.ld + p.lvc) + '}{' + KT.fmtTex(p.v0) + '} + ' + p.t0 + ' = ' + KT.fmtTex(Tck, 2) + '$ s' },
          { title: 'Số chu kỳ trong một phút', html: '$n = 60/' + KT.fmtTex(Tck, 2) + ' = ' + KT.fmtTex(n, 4) + '$' },
          { title: 'Năng suất kỹ thuật', html: '$N_{KT} = 60\\cdot ' + KT.fmtTex(n, 4) + '\\cdot ' + KT.fmtTex(p.q) + '\\cdot ' + KT.fmtTex(p.Kx) + '\\cdot ' + KT.fmtTex(p.Ki) + ' = ' + KT.fmtTex(Nkt, 2) + '$ m³/h' },
          { title: 'Năng suất thực dụng', html: '$N_{TD} = ' + KT.fmtTex(Nkt, 2) + '\\cdot ' + p.Z + '\\cdot ' + KT.fmtTex(p.Kt) + ' = ' + KT.fmtTex(Ntd, 1) + '$ m³/ca' }
        ],
        answers: [
          { key: 'T', label: 'Chu kỳ T_ck', unit: 's', value: Tck, digits: 2 },
          { key: 'Nkt', label: 'Năng suất kỹ thuật N_KT', unit: 'm³/h', value: Nkt, digits: 2 },
          { key: 'Ntd', label: 'Năng suất thực dụng N_TD', unit: 'm³/ca', value: Ntd, digits: 1 }
        ],
        note: 'Tck tính bằng giây nên n = 60/Tck là số chu kỳ trong một phút (khớp công thức giải đề N = 3600·q·Kx·Ki/Tck). Hệ số Kx, Ki cho sẵn trong đề vì slide không có dải số.'
      };
    }
  },
  {
    id: 'c4-t8', chapter: 4, type: 'calc', code: 'T8', source: 'Slide Ch4 tr.38, 44–45',
    title: 'Máy cạp: chiều dài cạp, chiều dài rải và năng suất',
    params: { q: 8, Ks: 0.8, b: 2.5, hd: 0.2, hr: 0.3, rho: 1.2, l2: 500, l4: 520, v1: 0.8, v2: 2.5, v3: 1.5, v4: 3.0, t0: 60, Z: 8, Kt: 0.8 },
    random: function () {
      var l2 = KT.rand(300, 800, 10);
      return {
        q: KT.pick([3, 6, 8, 10, 15]), Ks: KT.pick([0.8, 1.0]), b: KT.rand(1.65, 2.75, 0.05), hd: KT.rand(0.12, 0.32, 0.01),
        hr: KT.rand(0.22, 0.55, 0.01), rho: KT.rand(1.1, 1.3, 0.05), l2: l2, l4: l2 + KT.rand(0, 40, 5),
        v1: KT.rand(0.6, 1.0, 0.1), v2: KT.rand(2.0, 3.0, 0.1), v3: KT.rand(1.2, 2.0, 0.1), v4: KT.rand(2.5, 3.5, 0.1),
        t0: KT.rand(40, 90, 5), Z: KT.pick([7, 8]), Kt: KT.pick([0.8, 0.85])
      };
    },
    solve: function (p) {
      var ld = p.q * p.Ks / (p.b * p.hd * p.rho);
      var Ld = ld + 0.5;
      var lr = p.q * p.Ks / (p.hr * p.b);
      var Tck = p.t0 + Ld / p.v1 + p.l2 / p.v2 + lr / p.v3 + p.l4 / p.v4;
      var n = 60 / (Tck / 60);
      var Nkt = p.q * n * p.Ks / p.rho;
      var Ntd = Nkt * p.Z * p.Kt;
      return {
        statement: '<p>Máy cạp thùng q = ' + KT.fmt(p.q) + ' m³, hệ số xúc đất K_s = ' + KT.fmt(p.Ks) + (p.Ks < 1 ? ' (đất cát)' : ' (đất sét)') + ', bề rộng lưỡi cắt b = ' + KT.fmt(p.b) + ' m, chiều sâu cắt h_đ = ' + KT.fmt(p.hd) + ' m, chiều cao lớp rải h_rải = ' + KT.fmt(p.hr) + ' m, hệ số tơi ρ₀ = ' + KT.fmt(p.rho) + '. Quãng đường vận chuyển l₂ = ' + p.l2 + ' m, quay về l₄ = ' + p.l4 + ' m. Vận tốc khi cạp, vận chuyển, rải, quay về: ' + KT.fmt(p.v1) + '; ' + KT.fmt(p.v2) + '; ' + KT.fmt(p.v3) + '; ' + KT.fmt(p.v4) + ' m/s. Thời gian quay máy, nâng hạ lưỡi, sang số t₀ = ' + p.t0 + ' s. Z = ' + p.Z + ' h, Kt = ' + KT.fmt(p.Kt) + '. Tính chiều dài cạp thực tế, chiều dài rải, năng suất kỹ thuật và thực dụng.</p>',
        given: [['q', KT.fmt(p.q) + ' m³'], ['K_s', KT.fmt(p.Ks)], ['b', KT.fmt(p.b) + ' m'], ['h_{\\text{đ}}', KT.fmt(p.hd) + ' m'], ['h_{\\text{rải}}', KT.fmt(p.hr) + ' m'], ['\\rho_0', KT.fmt(p.rho)], ['l_2; l_4', p.l2 + '; ' + p.l4 + ' m'], ['v_1..v_4', KT.fmt(p.v1) + '; ' + KT.fmt(p.v2) + '; ' + KT.fmt(p.v3) + '; ' + KT.fmt(p.v4) + ' m/s'], ['t_0', p.t0 + ' s']],
        hints: [
          '$l_{\\text{đào}} = \\frac{qK_s}{b h_{\\text{đ}}\\rho_0}$, $L_{\\text{đào}} = l_{\\text{đào}} + 0{,}5$; $l_{\\text{rải}} = \\frac{qK_s}{h_{\\text{rải}} b}$.',
          '$T_{ck} = t_0 + \\frac{l_1}{v_1} + \\frac{l_2}{v_2} + \\frac{l_3}{v_3} + \\frac{l_4}{v_4}$ với $l_1 = L_{\\text{đào}}$, $l_3 = l_{\\text{rải}}$.',
          '$n = 60/T_{ck}$ (lần/giờ, $T_{ck}$ tính bằng phút); $N_{KT} = q\\,n\\,K_s/\\rho_0$; $N_{TD} = N_{KT}Z K_t$.'
        ],
        steps: [
          { title: 'Chiều dài cạp đất', html: '$l_{\\text{đào}} = \\frac{' + KT.fmtTex(p.q) + '\\cdot ' + KT.fmtTex(p.Ks) + '}{' + KT.fmtTex(p.b) + '\\cdot ' + KT.fmtTex(p.hd) + '\\cdot ' + KT.fmtTex(p.rho) + '} = ' + KT.fmtTex(ld, 2) + '$ m; $L_{\\text{đào}} = ' + KT.fmtTex(ld, 2) + ' + 0{,}5 = ' + KT.fmtTex(Ld, 2) + '$ m' },
          { title: 'Chiều dài rải đất', html: '$l_{\\text{rải}} = \\frac{' + KT.fmtTex(p.q) + '\\cdot ' + KT.fmtTex(p.Ks) + '}{' + KT.fmtTex(p.hr) + '\\cdot ' + KT.fmtTex(p.b) + '} = ' + KT.fmtTex(lr, 2) + '$ m' },
          { title: 'Chu kỳ', html: '$T_{ck} = ' + p.t0 + ' + \\frac{' + KT.fmtTex(Ld, 2) + '}{' + KT.fmtTex(p.v1) + '} + \\frac{' + p.l2 + '}{' + KT.fmtTex(p.v2) + '} + \\frac{' + KT.fmtTex(lr, 2) + '}{' + KT.fmtTex(p.v3) + '} + \\frac{' + p.l4 + '}{' + KT.fmtTex(p.v4) + '} = ' + KT.fmtTex(Tck, 1) + '$ s $= ' + KT.fmtTex(Tck / 60, 3) + '$ phút' },
          { title: 'Năng suất', html: '$n = 60/' + KT.fmtTex(Tck / 60, 3) + ' = ' + KT.fmtTex(n, 3) + '$ lần/h<br>$N_{KT} = ' + KT.fmtTex(p.q) + '\\cdot ' + KT.fmtTex(n, 3) + '\\cdot ' + KT.fmtTex(p.Ks) + '/' + KT.fmtTex(p.rho) + ' = ' + KT.fmtTex(Nkt, 2) + '$ m³/h<br>$N_{TD} = ' + KT.fmtTex(Nkt, 2) + '\\cdot ' + p.Z + '\\cdot ' + KT.fmtTex(p.Kt) + ' = ' + KT.fmtTex(Ntd, 1) + '$ m³/ca' }
        ],
        answers: [
          { key: 'Ld', label: 'Chiều dài cạp thực tế L_đào', unit: 'm', value: Ld, digits: 2 },
          { key: 'lr', label: 'Chiều dài rải l_rải', unit: 'm', value: lr, digits: 2 },
          { key: 'Nkt', label: 'Năng suất kỹ thuật N_KT', unit: 'm³/h', value: Nkt, digits: 2 },
          { key: 'Ntd', label: 'Năng suất thực dụng N_TD', unit: 'm³/ca', value: Ntd, digits: 1 }
        ],
        note: 'Slide ghi n là số chu kỳ trong một giờ, n = 60/Tck, nên Tck đổi ra phút. Các vận tốc và hệ số K_s cho sẵn trong đề.'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 5. THI CÔNG ĐẮP VÀ ĐẦM ĐẤT
     =================================================================== */
  {
    id: 'c5-q1', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.3',
    question: 'Khi đất đắp không đồng nhất, cách bố trí đúng là:',
    options: [
      { text: 'Đất khó thoát nước đắp ở dưới, đất dễ thoát nước đắp ở trên', correct: true, explain: 'Đúng; mặt lớp khó thoát nước làm dốc để nước không ứ đọng.' },
      { text: 'Đất dễ thoát nước đắp ở dưới, đất khó thoát nước ở trên', correct: false, explain: 'Ngược lại so với slide (trường hợp này chỉ được phép khi lớp thoát nước dày hơn chiều dày mao dẫn).' },
      { text: 'Trộn đều các loại đất rồi đắp', correct: false, explain: 'Slide yêu cầu đắp riêng theo từng lớp.' },
      { text: 'Đắp tùy ý, chỉ cần đầm kỹ', correct: false, explain: 'Phải đảm bảo thoát nước trong khối đắp.' }
    ]
  },
  {
    id: 'c5-q2', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.3',
    question: 'Khi lớp đất dễ thoát nước nằm dưới lớp không thoát nước, chiều dày lớp thoát nước phải:',
    options: [
      { text: 'Nhỏ hơn 10 cm', correct: false, explain: 'Không đúng.' },
      { text: 'Lớn hơn chiều dày mao dẫn', correct: true, explain: 'Đúng, để không gây hư hại cho công trình.' },
      { text: 'Bằng chiều dày lớp không thoát nước', correct: false, explain: 'Không phải yêu cầu của slide.' },
      { text: 'Bằng 1,5 lần chiều dài vấu đầm', correct: false, explain: 'Đó là chiều dày lớp rải khi đầm chân cừu.' }
    ]
  },
  {
    id: 'c5-q3', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.4',
    question: 'Nhân tố quan trọng nhất ảnh hưởng trực tiếp đến hiệu quả đầm nén là:',
    options: [
      { text: 'Độ ẩm của đất', correct: true, explain: 'Đúng.' },
      { text: 'Màu sắc của đất', correct: false, explain: 'Không liên quan.' },
      { text: 'Nhiệt độ không khí', correct: false, explain: 'Không phải nhân tố slide nêu.' },
      { text: 'Hướng gió', correct: false, explain: 'Không liên quan.' }
    ]
  },
  {
    id: 'c5-q4', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.4',
    question: 'Với đất ướt, việc đầm nén:',
    options: [
      { text: 'Rất dễ đạt độ chặt', correct: false, explain: 'Ngược lại.' },
      { text: 'Khó đạt đến độ chặt thiết kế', correct: true, explain: 'Đúng.' },
      { text: 'Không cần đầm', correct: false, explain: 'Không đúng.' },
      { text: 'Chỉ dùng được đầm chày', correct: false, explain: 'Slide không nêu.' }
    ]
  },
  {
    id: 'c5-q5', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.6',
    question: 'Đầm bê tông thủ công có trọng lượng:',
    options: [
      { text: '5 – 8 kg', correct: false, explain: 'Đó là đầm gang.' },
      { text: '30 – 40 kg', correct: false, explain: 'Không đúng.' },
      { text: '70 – 140 kg', correct: true, explain: 'Đúng; dùng cho 4 – 8 người đầm.' },
      { text: '1,5 – 4 tấn', correct: false, explain: 'Đó là quả nặng của đầm chày cơ giới.' }
    ]
  },
  {
    id: 'c5-q6', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.7',
    question: 'Dùng đầm thủ công nặng 60 – 70 kg thì lớp đất đổ dày:',
    options: [
      { text: '10 cm', correct: false, explain: 'Cho đầm 5 – 10 kg.' },
      { text: '15 cm', correct: false, explain: 'Cho đầm 30 – 40 kg.' },
      { text: '20 cm', correct: true, explain: 'Đúng.' },
      { text: '25 cm', correct: false, explain: 'Cho đầm 75 – 100 kg.' }
    ]
  },
  {
    id: 'c5-q7', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.7',
    question: 'Khi đầm thủ công, nhát đầm sau phải:',
    options: [
      { text: 'Cách nhát trước 10 cm', correct: false, explain: 'Sẽ để sót đất không được đầm.' },
      { text: 'Đè lên nhát trước một nửa nhát đầm', correct: true, explain: 'Đúng; nâng đầm lên 30 – 40 cm rồi cho rơi tự do.' },
      { text: 'Đè lên nhát trước 15 – 25 cm', correct: false, explain: 'Đó là vệt chồng của đầm máy.' },
      { text: 'Trùng hoàn toàn nhát trước', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c5-q8', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.8',
    question: 'Đầm lăn nhẵn mặt có tải trọng và số lượt đầm:',
    options: [
      { text: '4 – 20 tấn, 8 – 10 lượt', correct: true, explain: 'Đúng; lớp đất 10 – 30 cm.' },
      { text: '5 – 10 tấn, 8 – 12 lượt', correct: false, explain: 'Đó là đầm chân cừu.' },
      { text: '1,5 – 4 tấn, 4 – 6 lượt', correct: false, explain: 'Đó là đầm chày.' },
      { text: '4 – 6 lượt đất rời, 5 – 8 lượt đất dính', correct: false, explain: 'Đó là đầm bánh hơi.' }
    ]
  },
  {
    id: 'c5-q9', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.9',
    question: 'Để tránh hiện tượng "nổi sóng", "lùng bùng" khi đầm lăn nhẵn mặt cần:',
    options: [
      { text: 'Đầm nặng trước, nhẹ sau', correct: false, explain: 'Ngược lại.' },
      { text: 'Đầm nhẹ trước, nặng sau, nhiều lần', correct: true, explain: 'Đúng.' },
      { text: 'Tưới thật nhiều nước', correct: false, explain: 'Đất ướt khó đạt độ chặt.' },
      { text: 'Tăng tốc độ đầm', correct: false, explain: 'Không phải biện pháp slide nêu.' }
    ]
  },
  {
    id: 'c5-q10', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.11–12',
    question: 'Đầm lăn chân cừu (có vấu) có nhược điểm:',
    options: [
      { text: 'Dễ phá vỡ cấu trúc đất', correct: true, explain: 'Đúng theo slide.' },
      { text: 'Không đầm được đất dính', correct: false, explain: 'Chân cừu dùng tốt cho đất dính.' },
      { text: 'Chỉ đầm lớp dày 1 – 2 m', correct: false, explain: 'Đó là đầm chày.' },
      { text: 'Gây nổi sóng mặt đất', correct: false, explain: 'Đó là hiện tượng của đầm lăn nhẵn.' }
    ]
  },
  {
    id: 'c5-q11', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.12',
    question: 'Trong công thức số lượt đầm chân cừu n = K·F/(m·f), hệ số K bằng:',
    options: [
      { text: '1,0 – 1,1', correct: false, explain: 'Không đúng.' },
      { text: '1,3 – 1,5', correct: true, explain: 'Đúng.' },
      { text: '1,5 – 2', correct: false, explain: 'Đó là hệ số an toàn K khi tính H_td (Chương 3).' },
      { text: '2 – 2,5', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c5-q12', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.13',
    question: 'Đầm chày (đầm nện) thường dùng để:',
    options: [
      { text: 'Gia cường đất nền những hố móng hẹp, lớp đất dày 1 – 2 m', correct: true, explain: 'Đúng.' },
      { text: 'Đầm mặt đường rộng', correct: false, explain: 'Không phải phạm vi của đầm chày.' },
      { text: 'Đầm lớp đất 10 – 30 cm', correct: false, explain: 'Đó là đầm lăn nhẵn.' },
      { text: 'Đầm bê tông sàn', correct: false, explain: 'Không liên quan.' }
    ]
  },
  {
    id: 'c5-q13', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.15',
    question: 'Chiều dày lớp đầm của đầm bánh hơi là:',
    options: [
      { text: '10 – 30 cm', correct: false, explain: 'Đó là đầm lăn nhẵn.' },
      { text: '25 – 50 cm', correct: true, explain: 'Đúng.' },
      { text: '1 – 2 m', correct: false, explain: 'Đó là đầm chày.' },
      { text: '0,3 – 1,5 m', correct: false, explain: 'Đó là đầm rung với đất cát.' }
    ]
  },
  {
    id: 'c5-q14', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.16–17',
    question: 'Sơ đồ đầm quay tròn của đầm bánh hơi áp dụng khi:',
    options: [
      { text: 'Đầm lăn máy kéo, đoạn làm việc dài (nền đắp rộng > 10 m)', correct: true, explain: 'Đúng.' },
      { text: 'Đầm tự hành, đoạn làm việc ngắn', correct: false, explain: 'Đó là sơ đồ tiến lùi.' },
      { text: 'Hố móng hẹp', correct: false, explain: 'Hố hẹp dùng đầm chày.' },
      { text: 'Đất cát dày 1,5 m', correct: false, explain: 'Không liên quan sơ đồ.' }
    ]
  },
  {
    id: 'c5-q15', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.18',
    question: 'Đầm chấn động (đầm rung) đạt hiệu quả cao nhất khi:',
    options: [
      { text: 'Tần số dao động hạt đất bằng tần số dao động của máy', correct: true, explain: 'Đúng (hiện tượng cộng hưởng).' },
      { text: 'Biên độ dao động lớn nhất, tần số thấp', correct: false, explain: 'Đầm rung có tần số cao, biên độ nhỏ.' },
      { text: 'Đầm đất sét dẻo', correct: false, explain: 'Đầm rung dùng cho đất rời.' },
      { text: 'Đất khô hoàn toàn', correct: false, explain: 'Không phải điều kiện slide nêu.' }
    ]
  },
  {
    id: 'c5-q16', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.19',
    question: 'Khi đầm máy, đường đầm sau phải đè lên đường đầm trước:',
    options: [
      { text: '3 – 5 cm', correct: false, explain: 'Đó là vệt chồng của đầm bàn bê tông (Chương 10).' },
      { text: '15 – 25 cm', correct: true, explain: 'Đúng.' },
      { text: 'Một nửa vệt đầm', correct: false, explain: 'Đó là yêu cầu của đầm thủ công.' },
      { text: '50 cm', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c5-q17', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.19',
    question: 'Tốc độ đầm của lượt đầu và hai lượt cuối khi đầm máy là:',
    options: [
      { text: '2 – 2,5 km/h', correct: true, explain: 'Đúng; các lượt giữa có thể 8 – 10 km/h.' },
      { text: '8 – 10 km/h', correct: false, explain: 'Đó là tốc độ các lượt giữa.' },
      { text: '15 – 20 km/h', correct: false, explain: 'Quá nhanh.' },
      { text: '0,5 km/h', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c5-q18', chapter: 5, type: 'mcq', source: 'Slide Ch5 tr.20',
    question: 'Kiểm tra độ chặt của đất đã đầm: cứ bao nhiêu m³ lấy một mẫu bằng dao đai?',
    options: [
      { text: '50 – 100 m³', correct: false, explain: 'Không đúng.' },
      { text: '300 – 400 m³', correct: true, explain: 'Đúng; dao đai thể tích khoảng 1000 cm³.' },
      { text: '1000 m³', correct: false, explain: 'Không đúng.' },
      { text: 'Mỗi lớp đất lấy một mẫu', correct: false, explain: 'Slide quy định theo khối lượng 300 – 400 m³.' }
    ]
  },
  {
    id: 'c5-o1', chapter: 5, type: 'order', source: 'Slide Ch5 tr.7',
    question: 'Sắp xếp trình tự đầm đất thủ công:',
    steps: [
      'Rải đất thành lớp mỏng theo trọng lượng đầm, vệ sinh đất',
      'Điều chỉnh độ ẩm đất đến mức thích hợp',
      'Nâng đầm 30 – 40 cm cho rơi tự do, nhát sau đè nửa nhát trước',
      'Đầm nhiều lượt đến khi đạt độ chặt thiết kế',
      'Rải lớp đất tiếp theo và lặp lại đến độ cao thiết kế'
    ],
    explain: 'Theo slide Ch5 tr.7.'
  },
  {
    id: 'c5-o2', chapter: 5, type: 'order', source: 'Slide Ch5 tr.19–20',
    question: 'Sắp xếp trình tự kỹ thuật đầm đất bằng máy và kiểm tra:',
    steps: [
      'Rải đất thành từng lớp, vệ sinh đất',
      'Điều chỉnh độ ẩm phù hợp',
      'Đầm lượt đầu chậm 2 – 2,5 km/h',
      'Đầm các lượt giữa 8 – 10 km/h, vệt sau đè vệt trước 15 – 25 cm',
      'Đầm hai lượt cuối chậm 2 – 2,5 km/h',
      'Lấy mẫu dao đai kiểm tra độ chặt, độ ẩm'
    ],
    explain: 'Theo slide Ch5 tr.19–20.'
  },
  {
    id: 'c5-e1', chapter: 5, type: 'essay', source: 'Slide Ch5 tr.2–4, 19; File giải đề câu 6',
    question: 'Nêu yêu cầu cho đất đắp, kỹ thuật đắp (lấp) lại hố đào sau khi thi công xong công trình ngầm và các yếu tố ảnh hưởng đến việc đầm đất.',
    answer: '<ul><li>Yêu cầu: đảm bảo cường độ, ổn định, không lẫn tạp chất, độ ẩm thích hợp, nhanh đạt độ chặt thiết kế.</li><li>Kỹ thuật: xử lý mặt bằng, kiểm tra độ ẩm, đắp từng lớp rồi đầm; đất không đồng nhất thì đất khó thoát nước ở dưới, dễ thoát nước ở trên; xen lớp mỏng thoát nước; lớp thoát nước nằm dưới phải dày hơn chiều dày mao dẫn.</li><li>Yếu tố ảnh hưởng: độ ẩm (khô khó đầm, ướt khó đạt độ chặt); tải trọng, tốc độ, số lượt đầm; loại đất; chiều dày lớp rải.</li></ul>'
  },
  {
    id: 'c5-e2', chapter: 5, type: 'essay', source: 'Slide Ch5 tr.8–18',
    question: 'So sánh các loại máy đầm đất (phạm vi áp dụng, tải trọng, chiều dày lớp, số lượt).',
    answer: '<p>Lăn nhẵn (4 – 20 T, đất rời/ít dính, 10 – 30 cm, 8 – 10 lượt); chân cừu (5 – 10 T, đất dính, 10 – 40 cm, 8 – 12 lượt, n = KF/(mf)); đầm chày (1,5 – 4 T rơi 2 – 3 m, hố hẹp, 1 – 2 m, 4 – 6 lượt); bánh hơi (đất dính và rời, 25 – 50 cm, 4 – 6 / 5 – 8 lượt, sơ đồ quay tròn hoặc tiến lùi); đầm rung (đất rời, cát 0,3 – 1,5 m, sỏi 1 – 1,2 m).</p>'
  },
  {
    id: 'c5-t9', chapter: 5, type: 'calc', code: 'T9', source: 'Slide Ch5 tr.11–12',
    title: 'Số lượt đầm của đầm lăn chân cừu',
    params: { D: 1.4, B: 1.8, m: 140, f: 80, K: 1.4 },
    random: function () {
      return { D: KT.rand(1.0, 1.8, 0.1), B: KT.rand(1.2, 2.4, 0.1), m: KT.rand(100, 160, 4), f: KT.pick([60, 70, 80, 90, 100]), K: KT.pick([1.3, 1.4, 1.5]) };
    },
    solve: function (p) {
      var F = Math.PI * p.D * p.B;
      var fm = p.f / 10000;
      var n = p.K * F / (p.m * fm);
      var nl = Math.ceil(n - 1e-9);
      return {
        statement: '<p>Đầm lăn chân cừu có quả lăn đường kính D = ' + KT.fmt(p.D) + ' m, chiều dài B = ' + KT.fmt(p.B) + ' m, trên mặt có m = ' + p.m + ' vấu, diện tích mỗi vấu f = ' + p.f + ' cm². Lấy hệ số đầm K = ' + KT.fmt(p.K) + '. Tính số lượt đầm cần thiết.</p>',
        given: [['D', KT.fmt(p.D) + ' m'], ['B', KT.fmt(p.B) + ' m'], ['m', p.m + ' vấu'], ['f', p.f + ' cm²'], ['K', KT.fmt(p.K)]],
        hints: ['Diện tích một vòng lăn: $F = \\pi D B$.', '$n = K\\frac{F}{m f}$ (đổi f ra m²).'],
        steps: [
          { title: 'Diện tích một vòng lăn', html: '$F = \\pi\\cdot ' + KT.fmtTex(p.D) + '\\cdot ' + KT.fmtTex(p.B) + ' = ' + KT.fmtTex(F, 3) + '$ m²' },
          { title: 'Đổi đơn vị diện tích vấu', html: '$f = ' + p.f + '\\ \\text{cm}^2 = ' + KT.fmtTex(fm, 4) + '$ m²' },
          { title: 'Số lượt đầm', html: '$n = ' + KT.fmtTex(p.K) + '\\cdot\\frac{' + KT.fmtTex(F, 3) + '}{' + p.m + '\\cdot ' + KT.fmtTex(fm, 4) + '} = ' + KT.fmtTex(n, 2) + '$ ⇒ lấy <b>' + nl + ' lượt</b>' }
        ],
        answers: [
          { key: 'F', label: 'Diện tích một vòng lăn F', unit: 'm²', value: F, digits: 3 },
          { key: 'n', label: 'Số lượt đầm tính toán n', unit: 'lượt', value: n, digits: 2 }
        ],
        note: 'Slide định nghĩa F là diện tích một vòng lăn của quả lăn; với quả lăn hình trụ F = πDB. Số lượt thường nằm trong khoảng 8 – 12 lượt theo slide.'
      };
    }
  },
  {
    id: 'c5-t5b', chapter: 5, type: 'calc', code: 'T5', source: 'Slide Ch5 tr.20',
    title: 'Kiểm tra dung trọng khô và độ ẩm của đất đã đầm',
    params: { V: 1000, Ga: 1980, Gk: 1720 },
    random: function () {
      var gk = KT.rand(1.45, 1.80, 0.01);
      var W = KT.rand(0.08, 0.25, 0.005);
      var V = KT.pick([500, 1000]);
      var Gk = Math.round(gk * V);
      return { V: V, Gk: Gk, Ga: Math.round(Gk * (1 + W)) };
    },
    solve: function (p) {
      var gk = p.Gk / p.V;
      var W = (p.Ga - p.Gk) / p.Gk * 100;
      return {
        statement: '<p>Sau khi đầm một khối đất đắp, dùng dao đai thể tích V = ' + p.V + ' cm³ lấy mẫu. Khối lượng mẫu ẩm ' + p.Ga + ' g, sau khi sấy khô đến khối lượng không đổi còn ' + p.Gk + ' g. Tính dung trọng khô thực tế và độ ẩm của đất.</p>',
        given: [['V', p.V + ' cm³'], ['G_{\\text{ẩm}}', p.Ga + ' g'], ['G_{\\text{khô}}', p.Gk + ' g']],
        hints: ['$\\gamma_{\\text{khô}} = q_{\\text{khô}}/V$', '$W = \\frac{G_{\\text{ẩm}} - G_{\\text{khô}}}{G_{\\text{khô}}}\\cdot 100\\%$'],
        steps: [
          { title: 'Dung trọng khô', html: '$\\gamma_{\\text{khô}} = \\frac{' + p.Gk + '}{' + p.V + '} = ' + KT.fmtTex(gk, 3) + '$ g/cm³' },
          { title: 'Độ ẩm', html: '$W = \\frac{' + p.Ga + ' - ' + p.Gk + '}{' + p.Gk + '}\\cdot 100 = ' + KT.fmtTex(W, 2) + '\\%$' }
        ],
        answers: [
          { key: 'gk', label: 'Dung trọng khô γ_khô', unit: 'g/cm³', value: gk, digits: 3 },
          { key: 'W', label: 'Độ ẩm W', unit: '%', value: W, digits: 2 }
        ],
        note: 'Theo slide: sau khi đầm 300 – 400 m³ lấy một mẫu bằng dao đai khoảng 1000 cm³.'
      };
    }
  },
  {
    id: 'c5-t9b', chapter: 5, type: 'calc', code: 'T9', source: 'Slide Ch5 tr.13–14',
    title: 'Xung lực của đầm chày',
    params: { m: 2000, H: 2.5, F: 1.2 },
    random: function () {
      return { m: KT.rand(1500, 4000, 100), H: KT.rand(2, 3, 0.1), F: KT.rand(0.8, 2.0, 0.1) };
    },
    solve: function (p) {
      var g = 9.81;
      var v = Math.sqrt(2 * g * p.H);
      var I = p.m / p.F * v;
      return {
        statement: '<p>Đầm chày có quả nặng khối lượng m = ' + KT.fmt(p.m) + ' kg, nâng lên độ cao rơi H = ' + KT.fmt(p.H) + ' m, diện tích tiếp xúc với đất F = ' + KT.fmt(p.F) + ' m². Lấy g = 9,81 m/s². Tính vận tốc lúc chạm đất và xung lực I.</p>',
        given: [['m', KT.fmt(p.m) + ' kg'], ['H', KT.fmt(p.H) + ' m'], ['F', KT.fmt(p.F) + ' m²'], ['g', '9,81 m/s²']],
        hints: ['$I = \\frac{m}{F}\\sqrt{2gH}$ (Ns/m²).'],
        steps: [
          { title: 'Vận tốc chạm đất', html: '$\\sqrt{2gH} = \\sqrt{2\\cdot 9{,}81\\cdot ' + KT.fmtTex(p.H) + '} = ' + KT.fmtTex(v, 3) + '$ m/s' },
          { title: 'Xung lực', html: '$I = \\frac{' + KT.fmtTex(p.m) + '}{' + KT.fmtTex(p.F) + '}\\cdot ' + KT.fmtTex(v, 3) + ' = ' + KT.fmtTex(I, 0) + '$ Ns/m²' }
        ],
        answers: [
          { key: 'v', label: 'Vận tốc chạm đất √(2gH)', unit: 'm/s', value: v, digits: 3 },
          { key: 'I', label: 'Xung lực I', unit: 'Ns/m²', value: I, digits: 0 }
        ],
        note: 'Theo slide: quả nặng 1,5 – 4 T, rơi từ 2 – 3 m, đầm lớp đất 1 – 2 m, 4 – 6 lượt.'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 6. THI CÔNG CỌC ĐÓNG VÀ VÁN CỪ
     =================================================================== */
  {
    id: 'c6-q1', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.2',
    question: 'Yêu cầu chế tạo cọc tre nào sau đây là đúng?',
    options: [
      { text: 'Tre già trên 2 năm tuổi, dài 2 – 3 m, đường kính ≥ 60 mm', correct: true, explain: 'Đúng theo slide.' },
      { text: 'Tre non, dài 5 – 6 m', correct: false, explain: 'Phải là tre già, dài 2 – 3 m.' },
      { text: 'Đường kính 20 – 30 cm', correct: false, explain: 'Đó là đường kính cọc gỗ.' },
      { text: 'Đầu dưới vát nhọn sát mấu', correct: false, explain: 'Đầu dưới vát nhọn không được phạm vào mấu, cưa cách mấu 200 mm.' }
    ]
  },
  {
    id: 'c6-q2', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.2',
    question: 'Tuổi thọ của cọc tre chôn trong đất ẩm ướt thường xuyên:',
    options: [
      { text: 'Dưới 5 năm', correct: false, explain: 'Không đúng.' },
      { text: 'Khoảng 10 năm', correct: false, explain: 'Không đúng.' },
      { text: 'Khá cao, trên 50 năm', correct: true, explain: 'Đúng theo slide.' },
      { text: 'Không xác định', correct: false, explain: 'Slide nêu trên 50 năm.' }
    ]
  },
  {
    id: 'c6-q3', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.5',
    question: 'Cọc gỗ khi chế tạo cần làm dài hơn thiết kế khoảng:',
    options: [
      { text: '0,1 m', correct: false, explain: '10 cm là đoạn gọt ở đầu mũi cọc.' },
      { text: '0,3 – 0,5 m', correct: false, explain: 'Đó là phần dài thêm của ván cừ gỗ.' },
      { text: '0,5 m', correct: true, explain: 'Đúng.' },
      { text: '1,5 – 2 lần đường kính', correct: false, explain: 'Đó là chiều cao mũi nhọn của cọc gỗ.' }
    ]
  },
  {
    id: 'c6-q4', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.6',
    question: 'Chiều dày tối thiểu của ván cừ gỗ là:',
    options: [
      { text: '30 mm', correct: false, explain: 'Không đúng.' },
      { text: '50 mm', correct: false, explain: 'Không đúng.' },
      { text: '70 mm', correct: true, explain: 'Đúng; bề rộng mỗi bản 100 – 150 mm.' },
      { text: '8 – 16 mm', correct: false, explain: 'Đó là chiều dày ván cừ thép.' }
    ]
  },
  {
    id: 'c6-q5', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.7',
    question: 'Ván cừ thép có chiều dài:',
    options: [
      { text: '2 – 3 m', correct: false, explain: 'Đó là chiều dài cọc tre.' },
      { text: '12 – 25 m', correct: true, explain: 'Đúng; dày 8 – 16 mm, sơn chống rỉ trước khi đóng.' },
      { text: 'Tới 8 m', correct: false, explain: '8 m là chiều dài ván mà búa diezen đóng được.' },
      { text: '30 – 50 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c6-q6', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.9',
    question: 'Mỗi cọc bê tông cốt thép (theo slide) chịu được tải trọng:',
    options: [
      { text: '1 – 5 tấn', correct: false, explain: 'Không đúng.' },
      { text: '10 – 60 tấn', correct: true, explain: 'Đúng.' },
      { text: '100 – 200 tấn', correct: false, explain: 'Không đúng theo slide.' },
      { text: 'Không giới hạn', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c6-q7', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.13',
    question: 'Búa treo có năng suất thấp, mỗi phút đóng được:',
    options: [
      { text: '4 – 10 nhát', correct: true, explain: 'Đúng; dùng khi khối lượng cọc tương đối nhỏ.' },
      { text: '25 – 30 nhát', correct: false, explain: 'Đó là búa hơi đơn động.' },
      { text: '45 – 100 nhát', correct: false, explain: 'Đó là búa diezen.' },
      { text: '200 – 300 nhát', correct: false, explain: 'Đó là búa hơi song động.' }
    ]
  },
  {
    id: 'c6-q8', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.14',
    question: 'Để đạt năng suất tối đa và tránh cọc trồi khi đóng bằng búa hơi đơn động, trọng lượng búa phải:',
    options: [
      { text: '≥ trọng lượng cọc', correct: true, explain: 'Đúng theo slide.' },
      { text: '≤ 20% trọng lượng cọc', correct: false, explain: 'Không đúng.' },
      { text: 'Bằng trọng lượng mũ cọc', correct: false, explain: 'Không đúng.' },
      { text: 'Không liên quan trọng lượng cọc', correct: false, explain: 'Slide nêu rõ điều kiện này.' }
    ]
  },
  {
    id: 'c6-q9', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.15',
    question: 'Đặc điểm nào là của búa hơi song động?',
    options: [
      { text: 'Đóng 200 – 300 nhát/phút, làm việc tự động không cần giá búa, ít phá đầu cọc', correct: true, explain: 'Đúng; trọng lượng hữu ích chỉ 20 – 30% trọng lượng búa.' },
      { text: 'Hoạt động theo nguyên lý động cơ nổ hai kỳ', correct: false, explain: 'Đó là búa diezen.' },
      { text: 'Chày nặng 1 – 6 tấn, nâng 0,9 – 1,5 m', correct: false, explain: 'Đó là búa hơi đơn động.' },
      { text: 'Tời nâng búa rồi thả rơi tự do', correct: false, explain: 'Đó là búa treo.' }
    ]
  },
  {
    id: 'c6-q10', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.16',
    question: 'Búa diezen được dùng để đóng cọc ống có đường kính:',
    options: [
      { text: 'Φ < 45 cm', correct: true, explain: 'Đúng; ngoài ra cọc gỗ, cọc thép, cọc BTCT nhỏ, ván dài tới 8 m.' },
      { text: 'Φ < 55 cm', correct: false, explain: 'Đó là phạm vi của búa hơi đơn động.' },
      { text: 'Φ > 1 m', correct: false, explain: 'Không đúng.' },
      { text: 'Mọi đường kính', correct: false, explain: 'Có giới hạn.' }
    ]
  },
  {
    id: 'c6-q11', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.19',
    question: 'Điều kiện chọn búa theo năng lượng xung kích là:',
    options: [
      { text: 'E ≥ 25P (E: kGm, P: tấn)', correct: true, explain: 'Đúng.' },
      { text: 'E ≥ 1,4P', correct: false, explain: '1,4 là hệ số an toàn k trong công thức độ chối.' },
      { text: 'E ≤ 25P', correct: false, explain: 'Ngược dấu.' },
      { text: 'E ≥ 6P', correct: false, explain: '6 là hệ số thích dụng K của búa song động với cọc BTCT.' }
    ]
  },
  {
    id: 'c6-q12', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.20',
    question: 'Theo Bảng 14, hệ số thích dụng K của búa diezen kiểu ống khi đóng cọc BTCT là:',
    options: [
      { text: '3', correct: false, explain: 'Đó là búa treo với cọc BTCT.' },
      { text: '5', correct: false, explain: 'Đó là búa đơn động, diezen kiểu cột với cọc BTCT (hoặc song động với cọc gỗ).' },
      { text: '6', correct: true, explain: 'Đúng: búa song động, diezen kiểu ống – cọc BTCT.' },
      { text: '5,5', correct: false, explain: 'Đó là búa song động, diezen kiểu ống với cọc thép.' }
    ]
  },
  {
    id: 'c6-q13', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.27',
    question: 'Với cọc ma sát (cọc treo), cọc đóng đạt yêu cầu khi:',
    options: [
      { text: 'Đạt cao trình thiết kế của mũi cọc', correct: false, explain: 'Đó là yêu cầu với cọc chống.' },
      { text: 'Đạt độ chối thiết kế', correct: true, explain: 'Đúng.' },
      { text: 'Đóng đủ 100 nhát', correct: false, explain: 'Không phải tiêu chí.' },
      { text: 'Cọc bắt đầu nứt đầu', correct: false, explain: 'Đó là sự cố.' }
    ]
  },
  {
    id: 'c6-q14', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.27',
    question: 'Cọc không đạt độ chối thiết kế khi đóng qua đất sét phải nghỉ ít nhất bao lâu trước khi đóng bù kiểm tra?',
    options: [
      { text: '1 ngày', correct: false, explain: 'Không đúng.' },
      { text: '3 ngày', correct: false, explain: '3 ngày áp dụng khi đóng qua đất cát.' },
      { text: '6 ngày', correct: true, explain: 'Đúng.' },
      { text: '28 ngày', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c6-q15', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.28',
    question: 'Trong công thức độ chối, hệ số n với cọc BTCT có mũ đệm bằng:',
    options: [
      { text: '80 T/m²', correct: false, explain: 'Cọc gỗ có mũ đệm.' },
      { text: '100 T/m²', correct: false, explain: 'Cọc gỗ không có mũ đệm.' },
      { text: '150 T/m²', correct: true, explain: 'Đúng.' },
      { text: '500 T/m²', correct: false, explain: 'Cọc thép không có mũ đệm.' }
    ]
  },
  {
    id: 'c6-q16', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.26',
    question: 'Đóng cọc dưới móng bè theo sơ đồ ruộng cọc thì đóng:',
    options: [
      { text: 'Từ ngoài vào giữa', correct: false, explain: 'Đất bị nén chặt ở giữa làm cọc sau khó xuống.' },
      { text: 'Từ giữa ra', correct: true, explain: 'Đúng theo slide.' },
      { text: 'Theo một hàng từ trái sang phải', correct: false, explain: 'Đó là sơ đồ cọc chạy dài.' },
      { text: 'Ngẫu nhiên', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c6-q17', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.32',
    question: 'Khi gặp hiện tượng chối giả, xử lý bằng cách:',
    options: [
      { text: 'Tạm ngừng đóng ít ngày để độ chặt đất quanh cọc giảm dần rồi đóng tiếp', correct: true, explain: 'Đúng.' },
      { text: 'Nhổ cọc lên và nổ mìn', correct: false, explain: 'Đó là cách xử lý khi gặp vật cản.' },
      { text: 'Dùng búa song động tần số lớn', correct: false, explain: 'Đó là cách xử lý cọc trương nổi.' },
      { text: 'Thay vật đệm đầu cọc', correct: false, explain: 'Đó là cách xử lý nứt đầu cọc.' }
    ]
  },
  {
    id: 'c6-q18', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.33',
    question: 'Cách nào KHÔNG dùng để xử lý nứt đầu cọc khi đóng?',
    options: [
      { text: 'Chọn loại búa phù hợp', correct: false, explain: 'Là cách xử lý đúng.' },
      { text: 'Thay đổi chiều cao rơi búa', correct: false, explain: 'Là cách xử lý đúng.' },
      { text: 'Thay vật đệm đầu cọc mới', correct: false, explain: 'Là cách xử lý đúng.' },
      { text: 'Đóng mạnh hơn để vượt qua', correct: true, explain: 'Đúng là không được dùng: đóng mạnh hơn làm đầu cọc vỡ thêm.' }
    ]
  },
  {
    id: 'c6-q19', chapter: 6, type: 'mcq', source: 'Slide Ch6 tr.30–31',
    question: 'Khi đóng ván cừ (gỗ hoặc thép), thường ghép trước bao nhiêu tấm giữa hai thanh nẹp rồi mới đóng?',
    options: [
      { text: '2 – 3 tấm', correct: false, explain: '2 – 3 là số lần đóng để đến độ sâu thiết kế.' },
      { text: '10 – 12 tấm', correct: true, explain: 'Đúng.' },
      { text: '20 – 25 tấm', correct: false, explain: 'Không đúng.' },
      { text: 'Từng tấm một', correct: false, explain: 'Slide hướng dẫn ghép 10 – 12 tấm.' }
    ]
  },
  {
    id: 'c6-o1', chapter: 6, type: 'order', source: 'Slide Ch6 tr.23',
    question: 'Sắp xếp trình tự lắp cọc BTCT vào giá búa:',
    steps: [
      'Vận chuyển cọc đến vị trí đóng',
      'Móc dây treo cọc (dây 1) vào móc trên và dây treo búa (dây 2) vào móc dưới của cọc',
      'Hai tời cùng kéo hai dây nâng cọc lên cao',
      'Dây 2 ngừng kéo, dây 1 kéo tiếp đưa cọc về thẳng đứng',
      'Ghép cọc vào giá búa'
    ],
    explain: 'Theo slide Ch6 tr.23.'
  },
  {
    id: 'c6-o2', chapter: 6, type: 'order', source: 'Slide Ch6 tr.24–27',
    question: 'Sắp xếp trình tự kỹ thuật đóng một cọc:',
    steps: [
      'Định vị, dùng cọc mốc đánh dấu vị trí cọc',
      'Đưa cọc vào giá búa, kiểm tra phương hướng, cố định thiết bị giữ cọc',
      'Đóng nhẹ những nhát đầu để chỉnh sửa',
      'Đóng tiếp, luôn kiểm tra phương hướng cọc',
      'Dừng khi đạt cao trình thiết kế (cọc chống) hoặc độ chối thiết kế (cọc ma sát)'
    ],
    explain: 'Theo slide Ch6 tr.24, 27.'
  },
  {
    id: 'c6-o3', chapter: 6, type: 'order', source: 'Slide Ch6 tr.31',
    question: 'Sắp xếp trình tự đóng ván cừ thép:',
    steps: [
      'Kiểm tra mép ván cừ bằng cách ghép đoạn 2 m và kéo trượt thử',
      'Dùng sơn đánh dấu vị trí các tấm cừ',
      'Định vị hàng cừ bằng máy trắc đạc',
      'Ghép trước 10 – 12 tấm giữa hai thanh nẹp định vị',
      'Đóng xuống dần'
    ],
    explain: 'Theo slide Ch6 tr.31.'
  },
  {
    id: 'c6-e1', chapter: 6, type: 'essay', source: 'Slide Ch6 tr.19–20, 28; File giải đề câu 5, 20',
    question: 'Trình bày cách chọn búa đóng cọc (năng lượng xung kích, hệ số thích dụng) và kiểm tra độ chối.',
    answer: '<ol><li>Chọn sơ bộ theo địa chất, chiều dài cọc, mật độ cọc trong đài.</li><li>Năng lượng: E = Qv²/2g ≥ 25P (kGm, P tấn); tra bảng chọn búa.</li><li>Hệ số thích dụng K = (M + q + q₁)/E so với Bảng 14 (cọc BTCT: song động/diezen ống 6; đơn động/diezen cột 5; treo 3).</li><li>Q_búa = 1,5 – 2 q_cọc để đóng hiệu quả.</li><li>Độ chối thiết kế e theo công thức slide (n theo vật liệu cọc, k = 1,4, m = 1); cọc ma sát đóng đến độ chối, không đạt thì nghỉ 3 ngày (cát) / 6 ngày (sét) rồi đóng bù.</li></ol>'
  },
  {
    id: 'c6-e2', chapter: 6, type: 'essay', source: 'Slide Ch6 tr.13–16',
    question: 'So sánh các loại búa đóng cọc (nguyên lý, thông số, phạm vi sử dụng).',
    answer: '<p>Búa treo (500 – 2000 kg, nâng 2,5 – 4 m, 4 – 10 nhát/phút, khối lượng nhỏ); búa hơi đơn động (chày 1 – 6 T, 0,9 – 1,5 m, 25 – 30 nhát/phút, cọc dài nặng, cọc ống Ø < 55 cm); búa hơi song động (200 – 2200 kg, 200 – 300 nhát/phút, tự động, ít phá đầu cọc, hạ cừ, cọc xiên); búa diezen (động cơ hai kỳ, 600 – 1200 kg, rơi 0,6 – 1,8 m, 45 – 100 nhát/phút, cọc nhỏ, cọc ống Ø < 45 cm, ván tới 8 m).</p>'
  },
  {
    id: 'c6-t10', chapter: 6, type: 'calc', code: 'T10', source: 'Slide Ch6 tr.19–20; File giải đề câu 5, 20',
    title: 'Chọn búa đóng cọc theo năng lượng và kiểm tra hệ số thích dụng',
    params: { P: 40, a: 30, L: 10, q1: 200, Q: 1800, H: 2.0, M: 3500, loai: 0 },
    random: function () {
      var a = KT.pick([25, 30, 35, 40]);
      return {
        P: KT.rand(20, 60, 5), a: a, L: KT.rand(6, 14, 1), q1: KT.rand(100, 300, 50),
        Q: KT.rand(1200, 3500, 100), H: KT.rand(1.5, 3.0, 0.1), M: KT.rand(3000, 7000, 100), loai: KT.pick([0, 1, 2])
      };
    },
    solve: function (p) {
      var tenBua = ['búa diezen kiểu ống (cùng dòng búa song động)', 'búa đơn động', 'búa treo'][p.loai];
      var Kmax = [6, 5, 3][p.loai];
      var Emin = 25 * p.P;
      var E = p.Q * p.H;
      var q = 2500 * (p.a / 100) * (p.a / 100) * p.L;
      var K = (p.M + q + p.q1) / E;
      var okE = E >= Emin, okK = K <= Kmax;
      return {
        statement: '<p>Cọc BTCT tiết diện ' + p.a + ' × ' + p.a + ' cm, dài L = ' + p.L + ' m, sức chịu tải P = ' + p.P + ' T, mũ và đệm cọc nặng q₁ = ' + p.q1 + ' kg. Dự kiến dùng ' + tenBua + ': trọng lượng phần chày Q = ' + KT.fmt(p.Q) + ' kg, chiều cao rơi H = ' + KT.fmt(p.H) + ' m, trọng lượng toàn bộ búa M = ' + KT.fmt(p.M) + ' kg. Lấy γ_BT = 2500 kG/m³. Kiểm tra búa theo năng lượng xung kích và hệ số thích dụng.</p>',
        given: [['P', p.P + ' T'], ['a \\times a', p.a + ' × ' + p.a + ' cm'], ['L', p.L + ' m'], ['q_1', p.q1 + ' kg'], ['Q', KT.fmt(p.Q) + ' kg'], ['H', KT.fmt(p.H) + ' m'], ['M', KT.fmt(p.M) + ' kg']],
        hints: [
          'Năng lượng tối thiểu $E_{min} = 25P$ (kGm); năng lượng búa $E = Qv^2/2g = QH$.',
          'Trọng lượng cọc $q = \\gamma_{BT}\\cdot a^2\\cdot L$.',
          '$K = (M + q + q_1)/E$, so với Bảng 14 (cọc BTCT: diezen ống/song động 6; đơn động 5; treo 3).'
        ],
        steps: [
          { title: 'Năng lượng tối thiểu', html: '$E_{min} = 25\\cdot ' + p.P + ' = ' + Emin + '$ kGm' },
          { title: 'Năng lượng của búa', html: '$E = QH = ' + KT.fmtTex(p.Q) + '\\cdot ' + KT.fmtTex(p.H) + ' = ' + KT.fmtTex(E, 0) + '$ kGm ' + (okE ? '≥' : '<') + ' ' + Emin + ' ⇒ ' + (okE ? 'thỏa' : '<b>không thỏa</b>, chọn búa lớn hơn') },
          { title: 'Trọng lượng cọc', html: '$q = 2500\\cdot ' + KT.fmtTex(p.a / 100, 2) + '^2\\cdot ' + p.L + ' = ' + KT.fmtTex(q, 0) + '$ kg' },
          { title: 'Hệ số thích dụng', html: '$K = \\frac{' + KT.fmtTex(p.M) + ' + ' + KT.fmtTex(q, 0) + ' + ' + p.q1 + '}{' + KT.fmtTex(E, 0) + '} = ' + KT.fmtTex(K, 3) + '$ ' + (okK ? '≤' : '>') + ' [K] = ' + Kmax + ' ⇒ ' + (okK ? 'thỏa' : '<b>không thỏa</b>') },
          { title: 'Tham khảo', html: 'Tỉ số $M/q = ' + KT.fmtTex(p.M / q, 2) + '$; slide khuyến nghị trọng lượng búa bằng 1,5 – 2 lần trọng lượng cọc để đóng hiệu quả.' }
        ],
        answers: [
          { key: 'Emin', label: 'Năng lượng tối thiểu E_min', unit: 'kGm', value: Emin, digits: 0 },
          { key: 'E', label: 'Năng lượng búa E', unit: 'kGm', value: E, digits: 0 },
          { key: 'q', label: 'Trọng lượng cọc q', unit: 'kg', value: q, digits: 0 },
          { key: 'K', label: 'Hệ số thích dụng K', unit: '', value: K, digits: 3 }
        ],
        note: 'Theo slide E = Qv²/2g; file giải đề dùng thêm hệ số 0,9 (diezen kiểu ống) và 0,4 (diezen kiểu cần): E = 0,9QH, E = 0,4QH. Web tính theo slide.'
      };
    }
  },
  {
    id: 'c6-t11', chapter: 6, type: 'calc', code: 'T11', source: 'Slide Ch6 tr.28',
    title: 'Độ chối thiết kế của cọc BTCT',
    params: { n: 150, a: 30, L: 10, M: 1.8, H: 200, q1: 0.2, P: 40, eps2: 0.2 },
    random: function () {
      return { n: 150, a: KT.pick([25, 30, 35, 40]), L: KT.rand(6, 14, 1), M: KT.rand(1.2, 3.5, 0.1), H: KT.rand(150, 300, 10), q1: KT.rand(0.1, 0.3, 0.05), P: KT.rand(20, 60, 5), eps2: 0.2 };
    },
    solve: function (p) {
      var k = 1.4, m = 1;
      var F = (p.a / 100) * (p.a / 100);
      var q = 2.5 * F * p.L;
      var E = p.M * p.H;
      var A = p.n * F * E / ((k * p.P / m) * (k * p.P / m + p.n * F));
      var B = (p.M + p.eps2 * (q + p.q1)) / (p.M + q + p.q1);
      var e = A * B;
      return {
        statement: '<p>Cọc BTCT có mũ đệm, tiết diện ' + p.a + ' × ' + p.a + ' cm, dài ' + p.L + ' m (γ = 2,5 T/m³), sức chịu tải thiết kế P = ' + p.P + ' T. Búa có trọng lượng chày M = ' + KT.fmt(p.M) + ' T, chiều cao rơi H = ' + p.H + ' cm. Mũ và đệm cọc q₁ = ' + KT.fmt(p.q1) + ' T. Lấy n = 150 T/m², k = 1,4, m = 1, ε² = ' + KT.fmt(p.eps2) + '. Tính độ chối thiết kế e (cm).</p>',
        given: [['n', '150 T/m²'], ['F', p.a + ' × ' + p.a + ' cm'], ['M', KT.fmt(p.M) + ' T'], ['H', p.H + ' cm'], ['q_1', KT.fmt(p.q1) + ' T'], ['P', p.P + ' T'], ['\\varepsilon^2', KT.fmt(p.eps2)]],
        hints: [
          'Năng lượng 1 nhát: $E = M\\cdot H$ (T.cm); trọng lượng cọc $q = 2{,}5\\,F\\,L$.',
          '$e = \\frac{nFE}{\\frac{kP}{m}\\left(\\frac{kP}{m} + nF\\right)}\\cdot\\frac{M + \\varepsilon^2(q + q_1)}{M + q + q_1}$'
        ],
        steps: [
          { title: 'Số liệu trung gian', html: '$F = ' + KT.fmtTex(F, 4) + '$ m²; $q = 2{,}5\\cdot ' + KT.fmtTex(F, 4) + '\\cdot ' + p.L + ' = ' + KT.fmtTex(q, 3) + '$ T; $E = ' + KT.fmtTex(p.M) + '\\cdot ' + p.H + ' = ' + KT.fmtTex(E, 1) + '$ T.cm' },
          { title: 'Thừa số thứ nhất', html: '$\\frac{' + p.n + '\\cdot ' + KT.fmtTex(F, 4) + '\\cdot ' + KT.fmtTex(E, 1) + '}{' + KT.fmtTex(k * p.P, 1) + '\\cdot(' + KT.fmtTex(k * p.P, 1) + ' + ' + KT.fmtTex(p.n * F, 2) + ')} = ' + KT.fmtTex(A, 4) + '$ cm' },
          { title: 'Thừa số thứ hai', html: '$\\frac{' + KT.fmtTex(p.M) + ' + ' + KT.fmtTex(p.eps2) + '(' + KT.fmtTex(q, 3) + ' + ' + KT.fmtTex(p.q1) + ')}{' + KT.fmtTex(p.M) + ' + ' + KT.fmtTex(q, 3) + ' + ' + KT.fmtTex(p.q1) + '} = ' + KT.fmtTex(B, 4) + '$' },
          { title: 'Độ chối', html: '$e = ' + KT.fmtTex(A, 4) + '\\cdot ' + KT.fmtTex(B, 4) + ' = ' + KT.fmtTex(e, 3) + '$ cm $= ' + KT.fmtTex(e * 10, 2) + '$ mm' }
        ],
        answers: [
          { key: 'q', label: 'Trọng lượng cọc q', unit: 'T', value: q, digits: 3 },
          { key: 'e', label: 'Độ chối thiết kế e', unit: 'cm', value: e, digits: 3 }
        ],
        note: 'E tính bằng T.cm nên e ra cm. Slide không định nghĩa ε; đề cho sẵn ε² = 0,2 (giáo trình và giải đề dùng thừa số (Q + 0,2q)/(Q + q), tương ứng ε² = 0,2).'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 7. THI CÔNG CỌC ÉP, CỌC NHỒI VÀ GIA CỐ NỀN
     (Giáo trình KTTC tập 1, mục 8.2 – 8.7)
     =================================================================== */
  {
    id: 'c7-q1', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.2.2, tr.107',
    question: 'Số lượng cọc ép thử trước khi ép đại trà là:',
    options: [
      { text: '0,5% – 1% tổng số cọc và không nhỏ hơn 3 cọc', correct: true, explain: 'Đúng theo mục 8.2.2.' },
      { text: '1% – 2% tổng số cọc và không nhỏ hơn 2 cọc', correct: false, explain: 'Sai tỷ lệ và số tối thiểu.' },
      { text: '5% tổng số cọc', correct: false, explain: 'Không đúng.' },
      { text: 'Luôn đúng 3 cọc', correct: false, explain: 'Lấy 0,5 – 1% tổng số cọc, tối thiểu 3 cọc.' }
    ]
  },
  {
    id: 'c7-q2', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.2.1, tr.107',
    question: 'Giải pháp cọc ép rất phù hợp với trường hợp nào?',
    options: [
      { text: 'Công trình cao tầng tải trọng rất lớn trên nền đá', correct: false, explain: 'Không phải phạm vi nêu trong giáo trình.' },
      { text: 'Sửa chữa công trình cũ; công trình mới bước cột ≈ 4 m, dưới 10 tầng, nền yếu, gần công trình cũ', correct: true, explain: 'Đúng theo mục 8.2.1.' },
      { text: 'Trụ cầu vượt sông', correct: false, explain: 'Không đúng.' },
      { text: 'Chỉ dùng cho công trình tạm', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q3', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.2.3, tr.107',
    question: 'Giải pháp “ép sau” là:',
    options: [
      { text: 'Ép cọc xong mới thi công đài móng', correct: false, explain: 'Đó là ép trước.' },
      { text: 'Dùng đoạn cọc dẫn ép đầu cọc xuống sâu trong đất', correct: false, explain: 'Đó là ép âm.' },
      { text: 'Thi công đài móng và vài tầng nhà xong mới ép cọc qua lỗ chờ hình côn trong móng', correct: true, explain: 'Đúng; đối trọng là phần công trình đã xây, đoạn cọc dài 2 – 2,5 m.' },
      { text: 'Ép cọc sau khi đóng cọc không đạt độ chối', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q4', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.2.4, tr.108',
    question: 'Lực nén danh định lớn nhất của thiết bị ép cọc phải:',
    options: [
      { text: 'Không nhỏ hơn 1,4 lần lực nén lớn nhất P_ép max theo thiết kế', correct: true, explain: 'Đúng theo mục 8.2.4.' },
      { text: 'Bằng sức chịu tải cho phép của cọc', correct: false, explain: 'Không đủ.' },
      { text: 'Không nhỏ hơn 1,1 P_ép max', correct: false, explain: 'Hệ số là 1,4.' },
      { text: 'Bằng 1,5 – 2 lần P_ép max', correct: false, explain: '1,5 – 2 lần là lực ép dừng so với sức chịu tải cho phép.' }
    ]
  },
  {
    id: 'c7-q5', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.2.6, tr.108',
    question: 'Độ nghiêng cho phép của bệ máy ép và của đoạn cọc thứ 2 lần lượt là:',
    options: [
      { text: '1% và 0,5%', correct: false, explain: 'Đảo ngược.' },
      { text: '0,5% và 1%', correct: true, explain: 'Đúng.' },
      { text: '1% và 1%', correct: false, explain: 'Bệ máy chỉ ≤ 0,5%.' },
      { text: '0,5% và 2%', correct: false, explain: 'Đoạn 2 ≤ 1%.' }
    ]
  },
  {
    id: 'c7-q6', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.2.6, tr.108',
    question: 'Trước khi hàn nối đoạn cọc thứ 2, cần gia tải tạo áp lực ở mặt tiếp xúc khoảng:',
    options: [
      { text: '1 – 2 kG/cm²', correct: false, explain: 'Không đúng.' },
      { text: '3 – 4 kG/cm²', correct: true, explain: 'Đúng theo mục 8.2.6.' },
      { text: '6 kG/cm²', correct: false, explain: '6 kG/cm² là áp lực phun chất gia cố cột xi măng đất.' },
      { text: '10 kG/cm²', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q7', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.2.6, tr.109',
    question: 'Điều kiện nào KHÔNG thuộc ba điều kiện công nhận cọc ép xong?',
    options: [
      { text: 'Đạt chiều sâu xấp xỉ chiều sâu thiết kế', correct: false, explain: 'Là điều kiện 1.' },
      { text: 'Lực ép bằng 1,5 – 2 lần sức chịu tải cho phép', correct: false, explain: 'Là điều kiện 2.' },
      { text: 'Ngàm vào lớp đất tốt ít nhất 3 – 5 lần đường kính cọc', correct: false, explain: 'Là điều kiện 3.' },
      { text: 'Đạt độ chối thiết kế dưới 10 nhát búa cuối', correct: true, explain: 'Độ chối là tiêu chí của cọc đóng, không phải cọc ép.' }
    ]
  },
  {
    id: 'c7-q8', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.2.7, tr.109',
    question: 'Ở giai đoạn cuối khi ép cọc, lực ép được ghi với từng đoạn xuyên bao nhiêu?',
    options: [
      { text: '1 m', correct: false, explain: '1 m là nhịp ghi ở giai đoạn đầu và giữa.' },
      { text: '50 cm', correct: false, explain: 'Không đúng.' },
      { text: '20 cm, bắt đầu khi lực ép đạt 0,8 giá trị ép giới hạn tối thiểu', correct: true, explain: 'Đúng theo mục 8.2.7.' },
      { text: '30 – 50 cm', correct: false, explain: '30 – 50 cm là độ sâu ghi lần đầu.' }
    ]
  },
  {
    id: 'c7-q9', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3, tr.109',
    question: 'Phương pháp khoan dung dịch có thể thi công cọc nhồi đến độ sâu khoảng:',
    options: [
      { text: '20 m', correct: false, explain: 'Không đúng.' },
      { text: '40 m', correct: false, explain: 'Không đúng.' },
      { text: '70 m', correct: true, explain: 'Đúng theo mục 8.3.' },
      { text: '120 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q10', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.2, tr.110',
    question: 'Ống vách cọc khoan nhồi có đặc điểm:',
    options: [
      { text: 'Lớn hơn gầu khoan khoảng 10 cm, dài khoảng 6 m, nhô lên khỏi mặt đất 0,6 m', correct: true, explain: 'Đúng theo mục 8.3.2.' },
      { text: 'Bằng đường kính gầu, dài suốt chiều dài cọc', correct: false, explain: 'Ống vách chỉ đặt ở phần trên miệng hố.' },
      { text: 'Đường kính bằng 1,7 lần ống bao, cao 1 m', correct: false, explain: 'Ngược lại: ống bao có Ø bằng 1,7 lần ống vách, cao 1 m.' },
      { text: 'Lớn hơn gầu 30 cm, dài 2 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q11', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.2, tr.112',
    question: 'Thông số nào của dung dịch bentonite khi khoan là đúng?',
    options: [
      { text: 'Dung trọng 1,05 – 1,15; độ nhớt 18 – 45 s; pH 7 – 9; cát < 6%', correct: true, explain: 'Đúng theo mục 8.3.2.' },
      { text: 'Dung trọng 1,04 – 1,20; độ nhớt 20 – 30 s; pH 9 – 12', correct: false, explain: 'Đó là tiêu chuẩn dung dịch đáy hố sau thổi rửa.' },
      { text: 'Dung trọng 1,5 – 2,0; pH 5 – 6', correct: false, explain: 'Không đúng.' },
      { text: 'Liều lượng 100 – 150 kg/m³', correct: false, explain: 'Liều lượng 30 – 50 kg/m³.' }
    ]
  },
  {
    id: 'c7-q12', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.2, tr.112',
    question: 'Cao trình dung dịch bentonite trong hố khoan phải cao hơn mực nước ngầm lân cận ít nhất:',
    options: [
      { text: '0,3 – 0,5 m', correct: false, explain: '0,3 – 0,5 m/s là tốc độ kéo gầu.' },
      { text: '0,6 m', correct: false, explain: '0,6 m là chiều cao ống vách nhô lên mặt đất.' },
      { text: '1,2 – 1,5 m', correct: true, explain: 'Đúng.' },
      { text: '3 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q13', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.2, tr.111',
    question: 'Vì sao khi khoan đầy đất, gầu được kéo lên từ từ với tốc độ khoảng 0,3 – 0,5 m/s?',
    options: [
      { text: 'Để tiết kiệm nhiên liệu', correct: false, explain: 'Không phải lý do nêu trong giáo trình.' },
      { text: 'Để không gây hiệu ứng piston làm sập thành hố khoan', correct: true, explain: 'Đúng.' },
      { text: 'Để bentonite kịp đông cứng', correct: false, explain: 'Bentonite không đông cứng.' },
      { text: 'Để đất trong gầu không rơi', correct: false, explain: 'Không phải lý do chính.' }
    ]
  },
  {
    id: 'c7-q14', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.3, tr.114',
    question: 'Lòng hố khoan được coi là sạch sau thổi rửa khi:',
    options: [
      { text: 'Bùn lắng ≤ 10 cm; dung dịch đáy hố γ = 1,04 – 1,20 g/cm³, η = 20 – 30 s, pH = 9 – 12', correct: true, explain: 'Đúng theo mục 8.3.3.' },
      { text: 'Bùn lắng ≤ 30 cm', correct: false, explain: 'Giới hạn là 10 cm.' },
      { text: 'Dung dịch có pH 7 – 9', correct: false, explain: 'pH 7 – 9 là của dung dịch khoan; sau thổi rửa yêu cầu pH 9 – 12.' },
      { text: 'Thổi rửa đủ 2 giờ', correct: false, explain: 'Thời gian thổi rửa thường 20 – 30 phút.' }
    ]
  },
  {
    id: 'c7-q15', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.4, tr.113',
    question: 'Lồng thép cọc nhồi dùng thép chịu lực cường độ cao thì liên kết bằng cách:',
    options: [
      { text: 'Hàn hồ quang', correct: false, explain: 'Thép cường độ cao không được hàn.' },
      { text: 'Buộc dây thép mềm Ø2 mm hoặc kẹp chữ U có bắt ốc', correct: true, explain: 'Đúng.' },
      { text: 'Hàn tiếp điểm', correct: false, explain: 'Không được hàn.' },
      { text: 'Dán keo epoxy', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q16', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.5, tr.115',
    question: 'Đáy ống đổ bê tông cọc nhồi được đặt cách đáy hố khoan:',
    options: [
      { text: '0 cm (chạm đáy)', correct: false, explain: 'Chạm đáy dễ tắc ống.' },
      { text: '20 cm', correct: true, explain: 'Đúng; để tránh bị tắc ống.' },
      { text: '1 m', correct: false, explain: 'Không đúng.' },
      { text: '2 – 3 m', correct: false, explain: '2 – 3 m là chiều sâu ống ngập trong BT khi đổ.' }
    ]
  },
  {
    id: 'c7-q17', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.6, tr.115',
    question: 'Bê tông cọc nhồi đổ theo phương pháp rút ống cần:',
    options: [
      { text: 'Độ sụt 6 – 8 cm, xi măng ≥ 250 kg/m³', correct: false, explain: 'Không đúng.' },
      { text: 'Độ sụt 18 ± 1 cm, xi măng tối thiểu 350 kg/m³', correct: true, explain: 'Đúng theo mục 8.3.6.' },
      { text: 'Độ sụt 18 – 20 cm, cốt liệu ≤ 50 mm, mác ≤ 300', correct: false, explain: 'Đó là yêu cầu bê tông tường trong đất (Barrette).' },
      { text: 'Độ sụt 25 cm, không cần xi măng tối thiểu', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q18', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.6, tr.116',
    question: 'Vì sao bê tông cọc nhồi phải đổ vượt cao độ thiết kế khoảng 1,2 m?',
    options: [
      { text: 'Để bù co ngót', correct: false, explain: 'Không phải lý do nêu trong giáo trình.' },
      { text: 'Phần BT mẻ đầu bị đẩy lên, tiếp xúc dung dịch nên chất lượng kém; đoạn vượt được phá bỏ khi đào đất móng', correct: true, explain: 'Đúng.' },
      { text: 'Để làm đài móng', correct: false, explain: 'Không đúng.' },
      { text: 'Để giữ lồng thép không bị đẩy nổi', correct: false, explain: 'Lồng được giữ bằng 3 đoạn thép góc hàn trên miệng ống vách.' }
    ]
  },
  {
    id: 'c7-q19', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.3.6, tr.115',
    question: 'Thời gian đổ bê tông một cọc nhồi nên khống chế trong:',
    options: [
      { text: '1 giờ', correct: false, explain: 'Không đúng.' },
      { text: '4 giờ', correct: true, explain: 'Đúng; mẻ bê tông đầu tiên bị đẩy nổi lên trên cùng nên cần phụ gia kéo dài thời gian ninh kết. Ngoài ra khoảng 1,5 giờ từ khi trộn phải đổ hết.' },
      { text: '8 giờ', correct: false, explain: 'Không đúng.' },
      { text: '24 giờ', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q20', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.4, tr.117 – 119',
    question: 'Yêu cầu nào đúng với tường trong đất (cọc Barrette)?',
    options: [
      { text: 'Tường dẫn sâu 1 – 1,5 m; đốt tường 4 – 6 m thi công không liên tục', correct: true, explain: 'Đúng theo mục 8.4.' },
      { text: 'Các đốt tường thi công liên tục, kề nhau', correct: false, explain: 'Thi công không liên tục, cách nhau bằng chiều dài một đốt.' },
      { text: 'Mác bê tông tối thiểu 400', correct: false, explain: 'Mác thường không lớn hơn 300.' },
      { text: 'Khoảng cách thanh cốt chủ ≤ 100 mm', correct: false, explain: 'Không nhỏ hơn 170 – 200 mm để BT chảy được.' }
    ]
  },
  {
    id: 'c7-q21', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.5.1, tr.120 – 121',
    question: 'Không nên dùng nền cọc cát khi:',
    options: [
      { text: 'Đất yếu dày ≥ 3 m', correct: false, explain: 'Đây là trường hợp nên dùng.' },
      { text: 'Hệ số rỗng nén chặt e_nc > 1 hoặc lớp đất yếu dày < 2 m', correct: true, explain: 'Đúng; lớp yếu mỏng thì dùng đệm cát tốt hơn.' },
      { text: 'Có nước ngầm', correct: false, explain: 'Cọc cát còn giúp nước lỗ rỗng thoát nhanh.' },
      { text: 'Vật liệu cát thô rẻ', correct: false, explain: 'Đó là ưu điểm.' }
    ]
  },
  {
    id: 'c7-q22', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.5.2, tr.121',
    question: 'Kiểm tra nền cọc cát bằng xuyên: khi nào nền có độ chặt I_D = 0,70 – 0,80?',
    options: [
      { text: 'p_t > 10000 kPa và p_d > 8000 kPa', correct: true, explain: 'Đúng theo mục 8.5.2.' },
      { text: 'p_t > 1000 kPa và p_d > 800 kPa', correct: false, explain: 'Sai bậc độ lớn.' },
      { text: 'p_t > 8000 kPa và p_d > 10000 kPa', correct: false, explain: 'Đảo ngược.' },
      { text: 'SPT n₃₀ > 50', correct: false, explain: 'Không phải tiêu chí của mục này.' }
    ]
  },
  {
    id: 'c7-q23', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.6.1, tr.123',
    question: 'Chiều dài lớn nhất và đường kính cột xi măng đất (phun khô) là:',
    options: [
      { text: '21 m; 500 – 800 mm', correct: true, explain: 'Đúng.' },
      { text: '70 m; 1000 – 1200 mm', correct: false, explain: 'Đó là số liệu cọc khoan nhồi.' },
      { text: '10 m; 300 mm', correct: false, explain: 'Không đúng.' },
      { text: '6 m; 400 – 500 mm', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-q24', chapter: 7, type: 'mcq', source: 'Giáo trình mục 8.7.2, tr.125',
    question: 'Phương pháp hạ cừ phù hợp với điều kiện xây chen trong đô thị, khu dân cư là:',
    options: [
      { text: 'Búa đóng', correct: false, explain: 'Trong khu dân cư đô thị không thể dùng phương pháp đóng búa.' },
      { text: 'Búa rung', correct: false, explain: 'Cần xem xét yêu cầu độ rung, độ ồn cho phép.' },
      { text: 'Máy ép thủy lực', correct: true, explain: 'Đúng theo mục 8.7.2.' },
      { text: 'Nổ mìn', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c7-o1', chapter: 7, type: 'order', source: 'Giáo trình mục 8.3, Hình 8.8, tr.110 – 117',
    question: 'Sắp xếp các quá trình thi công cọc khoan nhồi (khoan dung dịch):',
    steps: [
      'Hạ ống vách, lắp ống bao',
      'Khoan tạo lỗ trong dung dịch bentonite',
      'Nạo vét cặn lắng hạt thô (chờ 30 phút, vét bằng gầu)',
      'Hạ lồng cốt thép',
      'Lắp ống đổ bê tông (ống trime)',
      'Thổi rửa đáy hố khoan',
      'Đổ bê tông bằng phương pháp rút ống',
      'Rút ống vách'
    ],
    explain: 'Theo mục 8.3.2 – 8.3.6 và Hình 8.8.'
  },
  {
    id: 'c7-o2', chapter: 7, type: 'order', source: 'Giáo trình mục 8.2.6, tr.108',
    question: 'Sắp xếp trình tự ép một cọc gồm hai đoạn:',
    steps: [
      'Chỉnh máy cho trục khung, trục kích, trục cọc thẳng đứng; bệ máy nghiêng ≤ 0,5%; chạy thử',
      'Ép đoạn mũi, những giây đầu tốc độ xuyên ≤ 1 cm/s',
      'Dừng khi đầu đoạn mũi cách mặt đất chừng 50 cm',
      'Lắp đoạn 2 (nghiêng ≤ 1%), gia tải 3 – 4 kG/cm² rồi hàn nối',
      'Ép đoạn 2: đầu ≤ 1 cm/s, khi chuyển động đều ≤ 2 cm/s',
      'Dừng khi đủ chiều sâu, lực ép 1,5 – 2 lần sức chịu tải cho phép, ngàm 3 – 5d'
    ],
    explain: 'Theo mục 8.2.6.'
  },
  {
    id: 'c7-o3', chapter: 7, type: 'order', source: 'Giáo trình mục 8.5.2, tr.121',
    question: 'Sắp xếp trình tự thi công một cọc cát:',
    steps: [
      'Đào hố móng chừa lại khoảng 1 m trên cốt đáy móng',
      'Dùng chấn động ấn ống thép (đầu đóng) xuống cốt thiết kế',
      'Nhấc bộ chấn động, nhồi cát cao chừng 1 m',
      'Rung 15 – 20 s, rút ống lên khoảng 0,5 m',
      'Rung 10 – 15 s cho đầu ống mở, cát tụt xuống',
      'Rút ống dần đều, vừa rút vừa rung'
    ],
    explain: 'Theo mục 8.5.2.'
  },
  {
    id: 'c7-o4', chapter: 7, type: 'order', source: 'Giáo trình mục 8.6.1, tr.122',
    question: 'Sắp xếp các bước thi công cột xi măng đất (phun khô):',
    steps: [
      'Làm sạch mặt bằng',
      'Thiết lập mạng lưới định vị cột',
      'Thi công cột thử',
      'Thi công cột đại trà'
    ],
    explain: 'Theo mục 8.6.1.'
  },
  {
    id: 'c7-e1', chapter: 7, type: 'essay', source: 'Giáo trình mục 8.3, tr.109 – 117',
    question: 'Trình bày quy trình thi công cọc khoan nhồi bằng phương pháp khoan dung dịch và các yêu cầu kỹ thuật chính.',
    answer: '<ol><li>Chuẩn bị: mặt bằng, giảm ồn, định vị tim cọc; 2 cọc thi công liên tiếp cách &gt; 3d.</li><li>Hạ ống vách (lớn hơn gầu ~10 cm, dài ~6 m, nhô 0,6 m) bằng rung, ép hoặc dùng máy khoan; ống bao Ø = 1,7 Ø ống vách, cao 1 m, cắm 30 – 40 cm.</li><li>Khoan tạo lỗ: 20 – 30 vòng/phút, 8 – 15 m³/h (D1000 – 1200), kéo gầu 0,3 – 0,5 m/s; độ nghiêng ≤ 1%. Bentonite: cát &lt; 6%, dung trọng 1,05 – 1,15, nhớt 18 – 45 s, pH 7 – 9, 30 – 50 kg/m³, cao hơn MNN 1,2 – 1,5 m.</li><li>Xử lý cặn lắng: bước 1 chờ 30 phút vét cặn thô; bước 2 sau khi hạ thép thì thổi rửa 20 – 30 phút; sạch khi cặn ≤ 10 cm, γ 1,04 – 1,20 g/cm³, η 20 – 30 s, pH 9 – 12.</li><li>Hạ lồng thép: thép cường độ cao không hàn; con kê 3 – 6 m, 4 – 6 cái/mặt cắt; hàn 3 thép góc chống đẩy nổi.</li><li>Lắp ống đổ Ø25 – 30 cm, đáy cách đáy hố 20 cm.</li><li>Đổ BT: sụt 18 ± 1 cm, XM ≥ 350 kg/m³, nút hãm, ~0,6 m³/phút, một cọc ≤ 4 h, ống ngập 2 – 3 m, đổ vượt ~1,2 m.</li><li>Rút ống vách thẳng đứng, lấp hố, rào chắn.</li></ol>'
  },
  {
    id: 'c7-e2', chapter: 7, type: 'essay', source: 'Giáo trình mục 8.5 – 8.6, tr.120 – 123',
    question: 'So sánh hai giải pháp gia cố nền: cọc cát và cột xi măng đất (nguyên lý, phạm vi, kỹ thuật, kiểm tra).',
    answer: '<p><b>Cọc cát</b>: làm giếng cát thoát nước lỗ rỗng, nén chặt đất; dùng cho đất yếu dày ≥ 3 m, không dùng khi e_nc &gt; 1 hoặc lớp yếu &lt; 2 m. Thi công: chừa 1 m đất, ống Ø40 – 50 cm, nhồi cát 1 m, rung 15 – 20 s, rút 0,5 m, rung 10 – 15 s, rút dần. Kiểm tra: khoan mẫu (γ_nc, e_nc, c, φ), xuyên (p_t &gt; 10000 kPa, p_d &gt; 8000 kPa → I_D 0,70 – 0,80), bàn nén ≥ 4 m². Cường độ nền tăng 2 – 2,5 lần.</p><p><b>Cột xi măng đất (phun khô)</b>: trộn đất tại chỗ với xi măng phun bằng khí nén khi mũi trộn quay ngược và rút lên. 4 bước: làm sạch mặt bằng (nền ≥ 0,3 – 0,35 kg/cm²), lưới định vị, cột thử, đại trà. Thông số: 100 – 230 vòng/phút, rút 10 – 25 mm/vòng, 50 – 250 kg/m³, dài ≤ 21 m, Ø500 – 800 mm, 6 kG/cm². Phun ướt dùng vữa 20 MPa, ít dùng do khó điều chỉnh lượng nước.</p>'
  },
  {
    id: 'c7-t22', chapter: 7, type: 'calc', code: 'T22', source: 'Giáo trình mục 8.2.4 – 8.2.7, tr.108 – 109',
    title: 'Lực ép dừng và chọn lực nén của máy ép cọc',
    params: { P: 40, kmin: 1.5, kmax: 2.0 },
    random: function () {
      var kmin = KT.pick([1.5, 1.6, 1.7]);
      return { P: KT.rand(20, 80, 5), kmin: kmin, kmax: KT.pick([1.8, 1.9, 2.0]) };
    },
    solve: function (p) {
      var Pmin = p.kmin * p.P;
      var Pmax = p.kmax * p.P;
      var Pmay = 1.4 * Pmax;
      var Pghi = 0.8 * Pmin;
      return {
        statement: '<p>Cọc ép có sức chịu tải cho phép P = ' + p.P + ' T. Thiết kế quy định lực ép dừng P_ép min = ' + KT.fmt(p.kmin) + 'P và P_ép max = ' + KT.fmt(p.kmax) + 'P (trong khoảng 1,5 – 2 lần sức chịu tải cho phép). Tính lực ép giới hạn, lực nén danh định tối thiểu của máy ép và lực ép bắt đầu ghi nhật ký mỗi 20 cm.</p>',
        given: [['P', p.P + ' T'], ['k_{min}', KT.fmt(p.kmin)], ['k_{max}', KT.fmt(p.kmax)]],
        hints: [
          'Lực ép dừng bằng 1,5 – 2 lần sức chịu tải cho phép: $P_{ép\\,min} = k_{min}P$, $P_{ép\\,max} = k_{max}P$.',
          'Lực nén danh định của máy: $P_{\\text{máy}} \\ge 1{,}4\\,P_{ép\\,max}$.',
          'Giai đoạn cuối ghi lực ép mỗi 20 cm kể từ khi lực đạt $0{,}8\\,P_{ép\\,min}$.'
        ],
        steps: [
          { title: 'Lực ép giới hạn', html: '$P_{ép\\,min} = ' + KT.fmtTex(p.kmin) + '\\cdot ' + p.P + ' = ' + KT.fmtTex(Pmin, 1) + '$ T; $P_{ép\\,max} = ' + KT.fmtTex(p.kmax) + '\\cdot ' + p.P + ' = ' + KT.fmtTex(Pmax, 1) + '$ T' },
          { title: 'Lực nén danh định của máy', html: '$P_{\\text{máy}} \\ge 1{,}4\\cdot ' + KT.fmtTex(Pmax, 1) + ' = ' + KT.fmtTex(Pmay, 1) + '$ T' },
          { title: 'Mốc ghi lực ép mỗi 20 cm', html: '$0{,}8\\cdot ' + KT.fmtTex(Pmin, 1) + ' = ' + KT.fmtTex(Pghi, 1) + '$ T' },
          { title: 'Đối chiếu mục 8.2.5', html: 'Sức ép máy theo khuyến nghị 2 – 2,5 lần sức chịu tải thiết kế: $' + KT.fmtTex(2 * p.P, 0) + ' – ' + KT.fmtTex(2.5 * p.P, 1) + '$ T. Chọn máy thỏa đồng thời yêu cầu $\\ge ' + KT.fmtTex(Pmay, 1) + '$ T của mục 8.2.4.' }
        ],
        answers: [
          { key: 'Pmin', label: 'Lực ép giới hạn tối thiểu P_ép min', unit: 'T', value: Pmin, digits: 1 },
          { key: 'Pmax', label: 'Lực ép lớn nhất P_ép max', unit: 'T', value: Pmax, digits: 1 },
          { key: 'Pmay', label: 'Lực nén danh định tối thiểu của máy', unit: 'T', value: Pmay, digits: 1 },
          { key: 'Pghi', label: 'Lực ép bắt đầu ghi mỗi 20 cm', unit: 'T', value: Pghi, digits: 1 }
        ],
        note: 'Giáo trình nêu hai yêu cầu: mục 8.2.4 (lực máy ≥ 1,4 P_ép max) và mục 8.2.5 (sức ép máy bằng 2 – 2,5 lần sức chịu tải thiết kế). Đáp án lấy theo mục 8.2.4 vì gắn với lực ép thiết kế; mục 8.2.5 để đối chiếu. Đề cho sẵn hệ số k trong khoảng 1,5 – 2.'
      };
    }
  },
  {
    id: 'c7-t23', chapter: 7, type: 'calc', code: 'T23', source: 'Giáo trình mục 8.2.2, tr.107',
    title: 'Số lượng cọc ép thử',
    params: { N: 420 },
    random: function () {
      return { N: KT.pick([KT.rand(60, 290, 10), KT.rand(300, 1500, 10)]) };
    },
    solve: function (p) {
      var a = Math.max(3, Math.ceil(0.005 * p.N));
      var b = Math.max(3, Math.ceil(0.01 * p.N));
      return {
        statement: '<p>Một công trình có tổng số N = ' + p.N + ' cọc ép. Xác định số lượng cọc ép thử (nén tĩnh) cần thực hiện trước khi ép đại trà.</p>',
        given: [['N', p.N + ' cọc']],
        hints: [
          'Số cọc ép thử bằng 0,5% – 1% tổng số cọc và không nhỏ hơn 3 cọc.',
          'Làm tròn lên số nguyên.'
        ],
        steps: [
          { title: 'Theo tỷ lệ 0,5%', html: '$0{,}005\\cdot ' + p.N + ' = ' + KT.fmtTex(0.005 * p.N, 2) + '$ ⇒ lấy ' + Math.ceil(0.005 * p.N) + (Math.ceil(0.005 * p.N) < 3 ? ' &lt; 3 ⇒ lấy 3' : '') + ' cọc' },
          { title: 'Theo tỷ lệ 1%', html: '$0{,}01\\cdot ' + p.N + ' = ' + KT.fmtTex(0.01 * p.N, 2) + '$ ⇒ lấy ' + Math.ceil(0.01 * p.N) + (Math.ceil(0.01 * p.N) < 3 ? ' &lt; 3 ⇒ lấy 3' : '') + ' cọc' },
          { title: 'Kết luận', html: 'Số cọc ép thử từ <b>' + a + '</b> đến <b>' + b + '</b> cọc (vị trí do thiết kế quy định).' }
        ],
        answers: [
          { key: 'nmin', label: 'Số cọc thử tối thiểu', unit: 'cọc', value: a, digits: 0 },
          { key: 'nmax', label: 'Số cọc thử theo tỷ lệ 1%', unit: 'cọc', value: b, digits: 0 }
        ],
        note: 'Khi 0,5% – 1% tổng số cọc nhỏ hơn 3 thì vẫn phải thử 3 cọc.'
      };
    }
  },
  {
    id: 'c7-t24', chapter: 7, type: 'calc', code: 'T24', source: 'Giáo trình mục 8.3.6, tr.115 – 116',
    title: 'Khối lượng và thời gian đổ bê tông một cọc khoan nhồi',
    params: { D: 1.2, L: 40 },
    random: function () {
      return { D: KT.pick([0.8, 1.0, 1.2, 1.5, 1.8, 2.0]), L: KT.rand(25, 60, 1) };
    },
    solve: function (p) {
      var A = Math.PI * p.D * p.D / 4;
      var V = A * (p.L + 1.2);
      var t = V / 0.6;
      var ok = t <= 240;
      return {
        statement: '<p>Cọc khoan nhồi đường kính D = ' + KT.fmt(p.D) + ' m, chiều dài từ mũi đến cao độ thiết kế đầu cọc L = ' + p.L + ' m. Bê tông đổ vượt cao độ thiết kế 1,2 m, tốc độ đổ 0,6 m³/phút. Tính thể tích bê tông một cọc (chưa kể hao hụt, mở rộng thành hố), thời gian đổ và kiểm tra điều kiện thời gian đổ một cọc ≤ 4 giờ.</p>',
        given: [['D', KT.fmt(p.D) + ' m'], ['L', p.L + ' m'], ['\\Delta h', '1,2 m'], ['v', '0,6 m³/phút']],
        hints: [
          'Diện tích tiết diện $F = \\pi D^2/4$.',
          'Thể tích kể cả đoạn đổ vượt: $V = F(L + 1{,}2)$.',
          'Thời gian $t = V/0{,}6$ (phút), so với 4 giờ = 240 phút.'
        ],
        steps: [
          { title: 'Diện tích tiết diện', html: '$F = \\frac{\\pi\\cdot ' + KT.fmtTex(p.D) + '^2}{4} = ' + KT.fmtTex(A, 4) + '$ m²' },
          { title: 'Thể tích bê tông', html: '$V = ' + KT.fmtTex(A, 4) + '\\cdot(' + p.L + ' + 1{,}2) = ' + KT.fmtTex(V, 2) + '$ m³' },
          { title: 'Thời gian đổ', html: '$t = \\frac{' + KT.fmtTex(V, 2) + '}{0{,}6} = ' + KT.fmtTex(t, 1) + '$ phút $= ' + KT.fmtTex(t / 60, 2) + '$ giờ ' + (ok ? '≤ 4 giờ ⇒ thỏa' : '&gt; 4 giờ ⇒ <b>không thỏa</b>, cần tăng năng lực cấp bê tông hoặc dùng phụ gia kéo dài ninh kết') }
        ],
        answers: [
          { key: 'V', label: 'Thể tích bê tông một cọc', unit: 'm³', value: V, digits: 2 },
          { key: 't', label: 'Thời gian đổ', unit: 'phút', value: t, digits: 1 }
        ],
        note: 'Giáo trình cho số liệu kinh nghiệm (đổ vượt ~1,2 m, ~0,6 m³/phút, ≤ 4 giờ một cọc) chứ không cho công thức; bài vận dụng thể tích hình trụ. Mỗi mẻ trộn còn phải đổ hết trong khoảng 1,5 giờ từ khi bắt đầu trộn.'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 8. CÔNG TÁC VÁN KHUÔN (Slide Ch8 + TCVN 4453:1995)
     =================================================================== */
  {
    id: 'c8-q1', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.3',
    question: 'Số lần sử dụng (luân chuyển) của ván khuôn gỗ và ván khuôn thép lần lượt là:',
    options: [
      { text: '5 – 7 lần và 50 – 200 lần', correct: true, explain: 'Đúng theo slide.' },
      { text: '1 – 2 lần và 10 – 20 lần', correct: false, explain: 'Không đúng.' },
      { text: '10 – 15 lần và 100 lần', correct: false, explain: '100 lần là ván khuôn nhựa.' },
      { text: '50 – 200 lần và 5 – 7 lần', correct: false, explain: 'Đảo ngược.' }
    ]
  },
  {
    id: 'c8-q2', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.3',
    question: 'Dựng ván khuôn ở độ cao lớn hơn 6 m thì:',
    options: [
      { text: 'Được dùng giá đỡ để đứng thao tác', correct: false, explain: 'Giá đỡ chỉ dùng khi độ cao < 6 m.' },
      { text: 'Phải dùng sàn thao tác', correct: true, explain: 'Đúng.' },
      { text: 'Đứng trực tiếp trên ván khuôn', correct: false, explain: 'Không an toàn.' },
      { text: 'Dùng thang tre', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q3', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.10',
    question: 'Ván khuôn trượt, ván khuôn leo thường dùng cho:',
    options: [
      { text: 'Tuynen, đường hầm', correct: false, explain: 'Đó là ván khuôn di chuyển theo phương ngang.' },
      { text: 'Nhà dân quy mô nhỏ', correct: false, explain: 'Thường dùng ván khuôn gỗ.' },
      { text: 'Công trình cao, tiết diện không đổi: xilô, lõi, vách nhà cao tầng', correct: true, explain: 'Đúng.' },
      { text: 'Bể ngầm', correct: false, explain: 'Có thể dùng ván khuôn BTCT, xây gạch giữ lại.' }
    ]
  },
  {
    id: 'c8-q4', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.8',
    question: 'Nhược điểm của ván khuôn cố định là:',
    options: [
      { text: 'Khó sản xuất', correct: false, explain: 'Ưu điểm của nó chính là dễ sản xuất.' },
      { text: 'Tốn gỗ, liên kết bằng đinh nên chóng hỏng, độ luân chuyển kém', correct: true, explain: 'Đúng.' },
      { text: 'Phải tổ hợp nhiều môđun', correct: false, explain: 'Đó là đặc điểm ván khuôn định hình.' },
      { text: 'Cần hệ bánh xe di chuyển', correct: false, explain: 'Đó là ván khuôn di chuyển ngang.' }
    ]
  },
  {
    id: 'c8-q5', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.15',
    question: 'Bản đệm ở chân cột chống có tác dụng:',
    options: [
      { text: 'Vi chỉnh chiều cao cột chống', correct: false, explain: 'Đó là tác dụng của nêm.' },
      { text: 'Giảm ứng suất cục bộ', correct: true, explain: 'Đúng; bản đệm 10×10 hoặc 15×15 cm, dày 1 – 2 cm.' },
      { text: 'Cố định khoảng cách 2 tấm ván', correct: false, explain: 'Đó là thanh cữ.' },
      { text: 'Tạo hình dáng kết cấu', correct: false, explain: 'Đó là tấm ván khuôn.' }
    ]
  },
  {
    id: 'c8-q6', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.18',
    question: 'Ván khuôn móng đơn giật cấp: chiều cao mỗi tấm so với chiều cao bậc móng?',
    options: [
      { text: 'Bằng đúng chiều cao bậc', correct: false, explain: 'Không đúng.' },
      { text: 'Lớn hơn khoảng 5 cm', correct: true, explain: 'Đúng; khoảng cách nẹp ~15 – 25 cm.' },
      { text: 'Nhỏ hơn 5 cm', correct: false, explain: 'Không đúng.' },
      { text: 'Lớn hơn 20 cm', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q7', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.32',
    question: 'Ván khuôn cột được tính toán như:',
    options: [
      { text: 'Dầm đơn giản gối lên hai đầu cột', correct: false, explain: 'Không đúng.' },
      { text: 'Dầm liên tục, gối tựa là các gông cột', correct: true, explain: 'Đúng.' },
      { text: 'Dầm liên tục, gối tựa là xà gồ', correct: false, explain: 'Đó là ván sàn.' },
      { text: 'Công xôn ngàm ở chân cột', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q8', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.42',
    question: 'Khi tính khoảng cách xà gồ, ván sàn được tính như:',
    options: [
      { text: 'Dải ván rộng 1 m, dầm liên tục gối lên các xà gồ', correct: true, explain: 'Đúng.' },
      { text: 'Dầm gối lên các nẹp đứng', correct: false, explain: 'Đó là ván thành.' },
      { text: 'Bản kê 4 cạnh', correct: false, explain: 'Không đúng.' },
      { text: 'Dầm liên tục gối lên các cột chống', correct: false, explain: 'Đó là xà gồ hoặc ván đáy dầm.' }
    ]
  },
  {
    id: 'c8-q9', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.35',
    question: 'Khi lắp dựng ván khuôn dầm, bộ phận nào lắp trước?',
    options: [
      { text: 'Ván thành dầm phụ', correct: false, explain: 'Dầm chính lắp trước, chừa vị trí đón dầm phụ.' },
      { text: 'Ván đáy dầm (của dầm chính), kê tạm lên khung gia cường tại cột', correct: true, explain: 'Đúng: dầm chính trước, ván đáy trước rồi đến ván thành.' },
      { text: 'Ván sàn', correct: false, explain: 'Ván sàn lắp sau ván khuôn dầm.' },
      { text: 'Ván diềm', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q10', chapter: 8, type: 'mcq', source: 'Slide Ch8 tr.31',
    question: 'Nguyên lý tháo dỡ ván khuôn là:',
    options: [
      { text: 'Lắp trước tháo trước', correct: false, explain: 'Ngược lại.' },
      { text: 'Lắp trước tháo sau, lắp sau tháo trước', correct: true, explain: 'Đúng.' },
      { text: 'Tháo từ dưới lên', correct: false, explain: 'Không phải nguyên lý chung.' },
      { text: 'Tháo đồng thời toàn bộ', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q11', chapter: 8, type: 'mcq', source: 'TCVN 4453 mục 3.6.2; Slide Ch8 tr.49',
    question: 'Theo TCVN 4453:1995, cốp pha không còn chịu lực (thành dầm, cột, tường) được tháo khi bê tông đạt cường độ:',
    options: [
      { text: 'Trên 50 N/cm²', correct: true, explain: 'Đúng theo TCVN 3.6.2. Slide ghi 50 kG/cm² (khoảng 2 ngày); web theo TCVN.' },
      { text: '70% R₂₈', correct: false, explain: 'Đó là ván chịu lực, khẩu độ 2 – 8 m.' },
      { text: '100% R₂₈', correct: false, explain: 'Không cần đến mác thiết kế.' },
      { text: '25 kG/cm²', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q12', chapter: 8, type: 'mcq', source: 'TCVN 4453 Bảng 3',
    question: 'Bản sàn khẩu độ 6 m, cốp pha đáy được tháo khi BT đạt tối thiểu:',
    options: [
      { text: '50% R₂₈, 7 ngày', correct: false, explain: 'Áp dụng khẩu độ < 2 m.' },
      { text: '70% R₂₈, 10 ngày', correct: true, explain: 'Đúng: khẩu độ 2 – 8 m.' },
      { text: '90% R₂₈, 23 ngày', correct: false, explain: 'Áp dụng khẩu độ > 8 m.' },
      { text: '100% R₂₈, 28 ngày', correct: false, explain: 'Áp dụng cho ô văng, công xôn.' }
    ]
  },
  {
    id: 'c8-q13', chapter: 8, type: 'mcq', source: 'TCVN 4453 mục 3.6.4',
    question: 'Ô văng, công xôn, sê nô chỉ được tháo cột chống và cốp pha đáy khi:',
    options: [
      { text: 'BT đạt 50% R₂₈', correct: false, explain: 'Không đủ.' },
      { text: 'BT đạt 70% R₂₈', correct: false, explain: 'Không đủ.' },
      { text: 'BT đạt đủ mác thiết kế và đã có đối trọng chống lật', correct: true, explain: 'Đúng.' },
      { text: 'Sau 7 ngày', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q14', chapter: 8, type: 'mcq', source: 'TCVN 4453 mục 3.6.5',
    question: 'Khi tháo cốp pha sàn nhà nhiều tầng, cột chống “an toàn” được giữ lại:',
    options: [
      { text: 'Cách nhau 1 m dưới mọi dầm', correct: false, explain: 'Không đúng.' },
      { text: 'Cách nhau 3 m dưới các dầm có nhịp lớn hơn 4 m', correct: true, explain: 'Đúng.' },
      { text: 'Cách nhau 4 m dưới các dầm nhịp lớn hơn 3 m', correct: false, explain: 'Đảo số liệu.' },
      { text: 'Không cần giữ', correct: false, explain: 'Sai.' }
    ]
  },
  {
    id: 'c8-q15', chapter: 8, type: 'mcq', source: 'TCVN 4453 mục 3.3.2',
    question: 'Cốp pha dầm khẩu độ 8 m phải có độ vồng thi công:',
    options: [
      { text: '8 mm', correct: false, explain: 'f = 3L/1000 = 0,024 m.' },
      { text: '24 mm', correct: true, explain: 'f = 3·8/1000 = 0,024 m = 24 mm.' },
      { text: '32 mm', correct: false, explain: 'Không đúng.' },
      { text: 'Không cần độ vồng', correct: false, explain: 'Khẩu độ > 4 m phải có độ vồng.' }
    ]
  },
  {
    id: 'c8-q16', chapter: 8, type: 'mcq', source: 'TCVN 4453 Bảng A.2',
    question: 'Tải trọng động khi đổ BT trực tiếp từ thùng dung tích 1 m³ (cần trục tháp) là:',
    options: [
      { text: '200 daN/m²', correct: false, explain: 'Thùng < 0,2 m³.' },
      { text: '400 daN/m²', correct: false, explain: 'Thùng 0,2 – 0,8 m³ hoặc đổ bằng máy, ống vòi voi, đường ống bơm.' },
      { text: '600 daN/m²', correct: true, explain: 'Đúng: thùng > 0,8 m³.' },
      { text: '250 daN/m²', correct: false, explain: '250 là tải người, dụng cụ khi tính cốp pha sàn.' }
    ]
  },
  {
    id: 'c8-q17', chapter: 8, type: 'mcq', source: 'TCVN 4453 Bảng A.3',
    question: 'Hệ số vượt tải của áp lực ngang bê tông mới đổ là:',
    options: [
      { text: '1,1', correct: false, explain: '1,1 là của khối lượng cốp pha đà giáo.' },
      { text: '1,2', correct: false, explain: '1,2 là của BT và cốt thép.' },
      { text: '1,3', correct: true, explain: 'Đúng theo Bảng A.3.' },
      { text: '1,4', correct: false, explain: 'Không có trong Bảng A.3.' }
    ]
  },
  {
    id: 'c8-q18', chapter: 8, type: 'mcq', source: 'TCVN 4453 Phụ lục A.3',
    question: 'Độ võng cho phép của cốp pha bề mặt lộ ra ngoài của kết cấu là:',
    options: [
      { text: 'l/250', correct: false, explain: 'l/250 cho bề mặt bị che khuất.' },
      { text: 'l/400', correct: true, explain: 'Đúng.' },
      { text: 'l/1000', correct: false, explain: '1/1000 nhịp tự do là độ võng, độ lún của gỗ chống.' },
      { text: 'l/200', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q19', chapter: 8, type: 'mcq', source: 'TCVN 4453 Phụ lục A.2',
    question: 'Khi tính cốp pha về mặt biến dạng (độ võng), tải trọng được lấy:',
    options: [
      { text: 'Tải trọng tiêu chuẩn, không nhân hệ số vượt tải', correct: true, explain: 'Đúng theo A.2.' },
      { text: 'Tải tính toán, nhân hệ số vượt tải', correct: false, explain: 'Chỉ dùng khi tính khả năng chịu lực.' },
      { text: 'Tải tính toán nhân 0,9', correct: false, explain: '0,9 dùng khi xét đồng thời tải tạm thời và gió.' },
      { text: 'Chỉ tải bản thân', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q20', chapter: 8, type: 'mcq', source: 'TCVN 4453 Phụ lục A.1.1',
    question: 'Tải trọng do người và dụng cụ thi công khi tính cột chống đỡ kết cấu lấy:',
    options: [
      { text: '250 daN/m²', correct: false, explain: 'Dùng khi tính cốp pha sàn, vòm.' },
      { text: '150 daN/m²', correct: false, explain: 'Dùng khi tính nẹp gia cường.' },
      { text: '100 daN/m²', correct: true, explain: 'Đúng.' },
      { text: '200 daN/m²', correct: false, explain: '200 là tải đầm rung.' }
    ]
  },
  {
    id: 'c8-q21', chapter: 8, type: 'mcq', source: 'TCVN 4453 Bảng A.1; Slide Ch8 tr.32',
    question: 'Trong công thức áp lực ngang P = γH khi đầm dùi, H được giới hạn:',
    options: [
      { text: 'H ≤ R, R là bán kính tác dụng của đầm (TCVN khuyên R = 0,7 m)', correct: true, explain: 'Đúng.' },
      { text: 'H bằng toàn bộ chiều cao cột', correct: false, explain: 'H là chiều cao mỗi lớp đổ.' },
      { text: 'H ≥ 2R', correct: false, explain: 'Không đúng.' },
      { text: 'H ≤ 4 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-q22', chapter: 8, type: 'mcq', source: 'TCVN 4453 Bảng 1',
    question: 'Mức gồ ghề cho phép giữa các tấm cốp pha ghép nối là:',
    options: [
      { text: '1 mm', correct: false, explain: 'Không đúng.' },
      { text: '3 mm', correct: true, explain: 'Đúng theo Bảng 1.' },
      { text: '5 mm', correct: false, explain: '5 mm là sai lệch mặt phẳng trên mỗi mét dài.' },
      { text: '10 mm', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c8-o1', chapter: 8, type: 'order', source: 'Slide Ch8 tr.30',
    question: 'Sắp xếp trình tự lắp dựng ván khuôn cột:',
    steps: [
      'Xác định tim cột và cao độ dừng đổ',
      'Kiểm tra và điều chỉnh',
      'Thi công mốc ở chân cột',
      'Chỉnh thép chờ, lắp dựng cốt thép cột',
      'Lắp ván khuôn',
      'Lắp nẹp, gông',
      'Cân chỉnh tim cốt, lắp dây giằng, chống xiên, tăng đơ, văng chân'
    ],
    explain: 'Theo slide Ch8 tr.30.'
  },
  {
    id: 'c8-o2', chapter: 8, type: 'order', source: 'Slide Ch8 tr.39',
    question: 'Sắp xếp trình tự lắp dựng ván khuôn dầm – sàn:',
    steps: [
      'Xác định vị trí ván khuôn dầm, sàn bằng máy trắc đạc hoặc thước thép',
      'Lắp dựng ván khuôn dầm',
      'Lắp hệ xà gồ – cột chống, căn chỉnh cao độ và vị trí',
      'Rải ván khuôn sàn, ván diềm',
      'Điều chỉnh cao độ ván sàn bằng nêm ở chân cột chống'
    ],
    explain: 'Theo slide Ch8 tr.39.'
  },
  {
    id: 'c8-o3', chapter: 8, type: 'order', source: 'Slide Ch8 tr.41',
    question: 'Sắp xếp trình tự tháo dỡ ván khuôn dầm – sàn:',
    steps: [
      'Gõ nêm hạ chân cột chống sàn và dầm',
      'Tách và nghiêng các tấm ván sàn để tháo khỏi hệ cột chống',
      'Dùng xà beng đập tháo ván diềm',
      'Tháo ván đáy dầm',
      'Tháo các cột chống'
    ],
    explain: 'Theo slide Ch8 tr.41.'
  },
  {
    id: 'c8-o4', chapter: 8, type: 'order', source: 'Slide Ch8 tr.46',
    question: 'Sắp xếp trình tự lắp dựng ván khuôn vách:',
    steps: [
      'Giác mốc vị trí vách, lắp mốc định vị',
      'Quét chống dính, đặt chi tiết chôn sẵn, kiểm tra',
      'Lắp và gia cố tạm ván khuôn một bên',
      'Buộc cốt thép, đặt đường ống điện nước, lắp bu lông giằng',
      'Lắp ván khuôn bên còn lại, gia cố tạm',
      'Điều chỉnh, vặn chặt bu lông, chỉnh thẳng đứng, chống chắc',
      'Kiểm tra toàn diện, liên kết với ván khuôn cột, vách bên cạnh'
    ],
    explain: 'Theo slide Ch8 tr.46.'
  },
  {
    id: 'c8-e1', chapter: 8, type: 'essay', source: 'Slide Ch8 tr.4 – 11; File giải đề (so sánh ván khuôn gỗ và thép)',
    question: 'So sánh ván khuôn gỗ và ván khuôn kim loại; nêu các loại ván khuôn theo kỹ thuật lắp dựng.',
    answer: '<p><b>Ván khuôn gỗ</b>: gỗ tấm tự nhiên (nhóm VI trở lên) hoặc gỗ dán; dễ gia công; luân chuyển 5 – 7 lần; hợp công trình nhỏ, ít luân chuyển. <b>Ván khuôn kim loại</b>: tôn mỏng với khung thép hình; luân chuyển 50 – 200 lần; hợp công trình lớn, nhiều tầng. Hỗn hợp gỗ – thép: gỗ dán + khung kim loại, công trình vừa.</p><p><b>Theo kỹ thuật lắp dựng</b>: cố định (gỗ ván 2,5 – 4 cm, dễ sản xuất, tốn gỗ, luân chuyển kém); định hình (môđun nhà máy, tổ hợp khi lắp, tiện lợi); di chuyển phương đứng (leo, trượt: xilô, lõi, vách); di chuyển phương ngang (khung đỡ trên bánh xe: tuynen, đường hầm).</p>'
  },
  {
    id: 'c8-e2', chapter: 8, type: 'essay', source: 'Slide Ch8 tr.49 – 50; TCVN 4453 mục 3.6',
    question: 'Trình bày các quy định tháo dỡ cốp pha đà giáo theo TCVN 4453:1995.',
    answer: '<ol><li>Chỉ tháo khi BT đạt cường độ để chịu trọng lượng bản thân và tải thi công sau; tránh ứng suất đột ngột, va chạm.</li><li>Bộ phận không chịu lực (thành dầm, cột, tường): BT trên 50 N/cm² (slide ghi 50 kG/cm²).</li><li>Bộ phận chịu lực (đáy dầm, sàn, cột chống), theo Bảng 3: khẩu độ &lt; 2 m 50%R₂₈ – 7 ngày (≥ 80 N/cm²); 2 – 8 m 70% – 10 ngày; &gt; 8 m 90% – 23 ngày.</li><li>Ô văng, công xôn, sê nô: đủ mác thiết kế và có đối trọng chống lật.</li><li>Nhà nhiều tầng: giữ toàn bộ đà giáo, cột chống tấm sàn kề dưới tấm sắp đổ; tấm dưới nữa giữ cột chống an toàn cách 3 m dưới dầm nhịp &gt; 4 m.</li><li>Chất tải từng phần phải tính toán; chất toàn bộ tải khi BT đạt cường độ thiết kế.</li><li>Trình tự: lắp trước tháo sau, lắp sau tháo trước.</li></ol>'
  },
  {
    id: 'c8-t12', chapter: 8, type: 'calc', code: 'T12', source: 'Slide Ch8 tr.22; TCVN 4453 Phụ lục A; File giải đề đề 2',
    title: 'Ván khuôn thành móng: khoảng cách nẹp đứng',
    params: { a: 2, b: 2.5, c: 1.55, sig: 100, E: 110000, d: 3, m: 3 },
    random: function () {
      return { a: KT.rand(1.5, 3.0, 0.1), b: KT.rand(2.0, 4.0, 0.1), c: KT.rand(0.5, 1.6, 0.05), sig: KT.pick([90, 100, 110, 120]), E: 110000, d: KT.pick([2.5, 3, 3.5, 4]), m: KT.pick([0, 1, 2, 3]) };
    },
    solve: function (p) {
      var cach = ['đổ bằng máy bơm qua đường ống (ống vòi voi)', 'đổ trực tiếp từ thùng dung tích < 0,2 m³', 'đổ trực tiếp từ thùng dung tích 0,2 – 0,8 m³', 'đổ bằng cần trục tháp, thùng dung tích 1 m³ (> 0,8 m³)'][p.m];
      var qd = [400, 200, 400, 600][p.m];
      var R = 0.7;
      var H = Math.min(p.c, R);
      var P = 2500 * H;
      var qtc = P + qd;
      var qtt = 1.3 * P + 1.3 * qd;
      var W = 100 * p.d * p.d / 6;
      var I = 100 * Math.pow(p.d, 3) / 12;
      var l1 = Math.sqrt(10 * p.sig * W / (qtt / 100));
      var l2 = Math.pow(128 * p.E * I / (400 * qtc / 100), 1 / 3);
      var l = Math.min(l1, l2);
      var lc = Math.floor(l / 5) * 5;
      return {
        statement: '<p>Đài móng BTCT đổ tại chỗ kích thước a × b × c = ' + KT.fmt(p.a) + ' × ' + KT.fmt(p.b) + ' × ' + KT.fmt(p.c) + ' m. Ván khuôn thành bằng gỗ dày δ = ' + KT.fmt(p.d) + ' cm, [σ] = ' + p.sig + ' kG/cm², E = 1,1·10⁵ kG/cm². BT ' + cach + ', đầm dùi bán kính tác dụng R = 0,7 m, γ = 2500 kG/m³. Tính theo TCVN 4453 khoảng cách lớn nhất giữa các nẹp đứng (ván lộ ra ngoài, [f] = l/400).</p>',
        given: [['a \\times b \\times c', KT.fmt(p.a) + ' × ' + KT.fmt(p.b) + ' × ' + KT.fmt(p.c) + ' m'], ['\\delta', KT.fmt(p.d) + ' cm'], ['[\\sigma]', p.sig + ' kG/cm²'], ['E', '1,1·10⁵ kG/cm²'], ['R', '0,7 m'], ['q_{\\text{đ}}', qd + ' kG/m²']],
        hints: [
          'Áp lực ngang $P = \\gamma H$ với $H = \\min(c, R)$; tải động theo Bảng A.2.',
          'Hệ số vượt tải 1,3 cho cả áp lực ngang và tải động. Cắt dải ván rộng 1 m.',
          '$l_1 = \\sqrt{10[\\sigma]W/q^{tt}}$; $l_2 = \\sqrt[3]{128EI/(400q^{tc})}$ với q đổi về kG/cm.'
        ],
        steps: [
          { title: 'Tải trọng tiêu chuẩn', html: '$H = \\min(' + KT.fmtTex(p.c) + ';\\,0{,}7) = ' + KT.fmtTex(H, 2) + '$ m; $P = 2500\\cdot ' + KT.fmtTex(H, 2) + ' = ' + KT.fmtTex(P, 0) + '$ kG/m²; $q^{tc} = ' + KT.fmtTex(P, 0) + ' + ' + qd + ' = ' + KT.fmtTex(qtc, 0) + '$ kG/m²' },
          { title: 'Tải trọng tính toán', html: '$q^{tt} = 1{,}3\\cdot ' + KT.fmtTex(P, 0) + ' + 1{,}3\\cdot ' + qd + ' = ' + KT.fmtTex(qtt, 1) + '$ kG/m². Dải 1 m: $q^{tc} = ' + KT.fmtTex(qtc / 100, 2) + '$, $q^{tt} = ' + KT.fmtTex(qtt / 100, 3) + '$ kG/cm' },
          { title: 'Đặc trưng tiết diện', html: '$W = \\frac{100\\cdot ' + KT.fmtTex(p.d) + '^2}{6} = ' + KT.fmtTex(W, 1) + '$ cm³; $I = \\frac{100\\cdot ' + KT.fmtTex(p.d) + '^3}{12} = ' + KT.fmtTex(I, 1) + '$ cm⁴' },
          { title: 'Theo điều kiện bền', html: '$l_1 \\le \\sqrt{\\frac{10\\cdot ' + p.sig + '\\cdot ' + KT.fmtTex(W, 1) + '}{' + KT.fmtTex(qtt / 100, 3) + '}} = ' + KT.fmtTex(l1, 1) + '$ cm' },
          { title: 'Theo điều kiện biến dạng', html: '$l_2 \\le \\sqrt[3]{\\frac{128\\cdot 1{,}1\\cdot 10^5\\cdot ' + KT.fmtTex(I, 1) + '}{400\\cdot ' + KT.fmtTex(qtc / 100, 2) + '}} = ' + KT.fmtTex(l2, 1) + '$ cm' },
          { title: 'Chọn', html: '$l = \\min(l_1, l_2) = ' + KT.fmtTex(l, 1) + '$ cm ⇒ chọn khoảng cách nẹp đứng ' + lc + ' cm.' }
        ],
        answers: [
          { key: 'P', label: 'Áp lực ngang tiêu chuẩn P', unit: 'kG/m²', value: P, digits: 0 },
          { key: 'qtt', label: 'Tải trọng tính toán q^tt', unit: 'kG/m²', value: qtt, digits: 1 },
          { key: 'l1', label: 'l theo điều kiện bền', unit: 'cm', value: l1, digits: 1 },
          { key: 'l2', label: 'l theo điều kiện biến dạng', unit: 'cm', value: l2, digits: 1 }
        ],
        note: 'Kết quả không phụ thuộc bề rộng dải ván b vì q, W, I đều tỉ lệ với b. File giải đề lấy R = 0,75 m, hệ số 1,1 cho áp lực ngang và nhân tải động với 0,9; web theo TCVN 4453 (R = 0,7 m, hệ số 1,3).'
      };
    }
  },
  {
    id: 'c8-t13', chapter: 8, type: 'calc', code: 'T13', source: 'Slide Ch8 tr.43; TCVN 4453 Phụ lục A; File giải đề đề 4',
    title: 'Ván đáy dầm: chiều dày tối thiểu và độ võng',
    params: { b: 22, h: 40, l: 0.8, sig: 100, E: 110000, gg: 600, m: 3 },
    random: function () {
      return { b: KT.pick([20, 22, 25, 30]), h: KT.rand(30, 70, 5), l: KT.rand(0.6, 1.2, 0.1), sig: KT.pick([90, 100, 110, 120]), E: 110000, gg: KT.pick([550, 600, 650, 700]), m: KT.pick([0, 2, 3]) };
    },
    solve: function (p) {
      var qd = [400, 200, 400, 600][p.m];
      var cach = ['bơm qua đường ống', 'thùng < 0,2 m³', 'thùng 0,2 – 0,8 m³', 'cần trục tháp, thùng 1 m³'][p.m];
      var bm = p.b / 100, hm = p.h / 100, L = p.l * 100;
      var gBT = 2500 * bm * hm, gCT = 100 * bm * hm, gDam = 200 * bm, gDo = qd * bm;
      var qtc0 = gBT + gCT + gDam + gDo;
      var qtt0 = 1.2 * (gBT + gCT) + 1.3 * (gDam + gDo);
      function qtc(d) { return qtc0 + p.gg * bm * d / 100; }
      function qtt(d) { return qtt0 + 1.1 * p.gg * bm * d / 100; }
      var d1 = 3, d2 = 3, i;
      for (i = 0; i < 30; i++) { d1 = Math.sqrt(6 * (qtt(d1) / 100) * L * L / (10 * p.sig * p.b)); }
      for (i = 0; i < 30; i++) { d2 = Math.pow(12 * 400 * (qtc(d2) / 100) * L * L * L / (128 * p.E * p.b), 1 / 3); }
      var d = Math.max(d1, d2);
      var I = p.b * Math.pow(d, 3) / 12;
      var f = (qtc(d) / 100) * Math.pow(L, 4) / (128 * p.E * I);
      return {
        statement: '<p>Dầm BTCT tiết diện b × h = ' + p.b + ' × ' + p.h + ' cm, đổ bằng ' + cach + ', đầm dùi. Khoảng cách cột chống ván đáy l = ' + KT.fmt(p.l) + ' m. Gỗ ván: [σ] = ' + p.sig + ' kG/cm², E = 1,1·10⁵ kG/cm², γ_g = ' + p.gg + ' kG/m³. Theo TCVN 4453, xác định chiều dày tối thiểu của ván đáy theo điều kiện bền và biến dạng ([f] = l/400), và độ võng ứng với chiều dày đó. Bề rộng ván đáy bằng b.</p>',
        given: [['b \\times h', p.b + ' × ' + p.h + ' cm'], ['l', KT.fmt(p.l) + ' m'], ['[\\sigma]', p.sig + ' kG/cm²'], ['E', '1,1·10⁵ kG/cm²'], ['\\gamma_{g}', p.gg + ' kG/m³'], ['q_{\\text{đ}}', qd + ' kG/m²']],
        hints: [
          'Tải trên 1 m dài: ván $\\gamma_g b\\delta$ (n = 1,1); BT $2500bh$ và cốt thép $100bh$ (n = 1,2); đầm rung $200b$ và đổ BT $q_đ b$ (n = 1,3).',
          'Bền: $\\delta \\ge \\sqrt{\\dfrac{6\\,q^{tt}l^2}{10[\\sigma]b}}$; võng: $\\delta \\ge \\sqrt[3]{\\dfrac{12\\cdot 400\\,q^{tc}l^3}{128Eb}}$ (q kG/cm, l, b cm).',
          'Tải bản thân phụ thuộc δ nên tính lặp vài vòng.'
        ],
        steps: [
          { title: 'Tải trọng (chưa kể ván)', html: 'BT: $' + KT.fmtTex(gBT, 1) + '$; cốt thép: $' + KT.fmtTex(gCT, 2) + '$; đầm: $' + KT.fmtTex(gDam, 1) + '$; đổ: $' + KT.fmtTex(gDo, 1) + '$ kG/m ⇒ $q^{tc}_0 = ' + KT.fmtTex(qtc0, 2) + '$, $q^{tt}_0 = ' + KT.fmtTex(qtt0, 2) + '$ kG/m' },
          { title: 'Tải ván', html: '$g_v = ' + p.gg + '\\cdot ' + KT.fmtTex(bm, 2) + '\\cdot\\delta$; với $\\delta = ' + KT.fmtTex(d, 2) + '$ cm: $q^{tc} = ' + KT.fmtTex(qtc(d), 2) + '$, $q^{tt} = ' + KT.fmtTex(qtt(d), 2) + '$ kG/m' },
          { title: 'Theo điều kiện bền', html: '$\\delta_1 = \\sqrt{\\frac{6\\cdot ' + KT.fmtTex(qtt(d1) / 100, 4) + '\\cdot ' + KT.fmtTex(L, 0) + '^2}{10\\cdot ' + p.sig + '\\cdot ' + p.b + '}} = ' + KT.fmtTex(d1, 2) + '$ cm' },
          { title: 'Theo điều kiện biến dạng', html: '$\\delta_2 = \\sqrt[3]{\\frac{12\\cdot 400\\cdot ' + KT.fmtTex(qtc(d2) / 100, 4) + '\\cdot ' + KT.fmtTex(L, 0) + '^3}{128\\cdot 1{,}1\\cdot 10^5\\cdot ' + p.b + '}} = ' + KT.fmtTex(d2, 2) + '$ cm' },
          { title: 'Kết luận và độ võng', html: '$\\delta_{min} = ' + KT.fmtTex(d, 2) + '$ cm; $I = ' + KT.fmtTex(I, 1) + '$ cm⁴; $f = \\frac{q^{tc}l^4}{128EI} = ' + KT.fmtTex(f, 3) + '$ cm ≤ $[f] = l/400 = ' + KT.fmtTex(L / 400, 3) + '$ cm' }
        ],
        answers: [
          { key: 'd1', label: 'δ theo điều kiện bền', unit: 'cm', value: d1, digits: 2 },
          { key: 'd2', label: 'δ theo điều kiện biến dạng', unit: 'cm', value: d2, digits: 2 },
          { key: 'f', label: 'Độ võng ứng với δ_min', unit: 'cm', value: f, digits: 3 }
        ],
        note: 'Tải người và dụng cụ không đưa vào ván đáy dầm (TCVN A.1.1d quy định cho cốp pha sàn, vòm, nẹp và cột chống). Thực tế chọn chiều dày ván theo quy cách gỗ, lớn hơn δ_min.'
      };
    }
  },
  {
    id: 'c8-t14', chapter: 8, type: 'calc', code: 'T14', source: 'Slide Ch8 tr.32; TCVN 4453 Phụ lục A',
    title: 'Ván khuôn cột: khoảng cách gông',
    params: { a: 40, Hc: 3.6, sig: 100, E: 110000, d: 3, m: 0 },
    random: function () {
      return { a: KT.pick([25, 30, 35, 40, 45, 50, 60]), Hc: KT.rand(3.0, 4.5, 0.1), sig: KT.pick([90, 100, 110, 120]), E: 110000, d: KT.pick([2.5, 3, 3.5, 4]), m: KT.pick([0, 1, 2, 3]) };
    },
    solve: function (p) {
      var qd = [400, 200, 400, 600][p.m];
      var cach = ['bơm qua đường ống (ống vòi voi)', 'đổ trực tiếp từ thùng < 0,2 m³', 'đổ trực tiếp từ thùng 0,2 – 0,8 m³', 'đổ trực tiếp từ thùng > 0,8 m³'][p.m];
      var R = 0.7;
      var P = 2500 * R;
      var qtc = (P + qd) * p.a / 100;
      var qtt = 1.3 * (P + qd) * p.a / 100;
      var W = p.a * p.d * p.d / 6;
      var I = p.a * Math.pow(p.d, 3) / 12;
      var l1 = Math.sqrt(10 * p.sig * W / (qtt / 100));
      var l2 = Math.pow(128 * p.E * I / (400 * qtc / 100), 1 / 3);
      var l = Math.min(l1, l2);
      var lc = Math.floor(l / 5) * 5;
      var n = Math.ceil(p.Hc * 100 / lc) + 1;
      return {
        statement: '<p>Cột BTCT tiết diện ' + p.a + ' × ' + p.a + ' cm, cao ' + KT.fmt(p.Hc) + ' m; ván khuôn gỗ dày δ = ' + KT.fmt(p.d) + ' cm, [σ] = ' + p.sig + ' kG/cm², E = 1,1·10⁵ kG/cm². BT ' + cach + ', đầm dùi R = 0,7 m, γ = 2500 kG/m³. Tính khoảng cách lớn nhất giữa các gông cột theo TCVN 4453 ([f] = l/400) và số gông sơ bộ.</p>',
        given: [['a', p.a + ' cm'], ['H_{c}', KT.fmt(p.Hc) + ' m'], ['\\delta', KT.fmt(p.d) + ' cm'], ['[\\sigma]', p.sig + ' kG/cm²'], ['R', '0,7 m'], ['q_{\\text{đ}}', qd + ' kG/m²']],
        hints: [
          'Cột cao hơn R nên H = R = 0,7 m: $P = \\gamma R$.',
          'Tải trên một mặt ván rộng a: $q = (P + q_đ)\\cdot a$; hệ số vượt tải 1,3.',
          'Gông là gối tựa của dầm liên tục: $l_1 = \\sqrt{10[\\sigma]W/q^{tt}}$, $l_2 = \\sqrt[3]{128EI/(400q^{tc})}$.'
        ],
        steps: [
          { title: 'Áp lực ngang', html: '$P = 2500\\cdot 0{,}7 = ' + KT.fmtTex(P, 0) + '$ kG/m²; $q^{tc} = (' + KT.fmtTex(P, 0) + ' + ' + qd + ')\\cdot ' + KT.fmtTex(p.a / 100, 2) + ' = ' + KT.fmtTex(qtc, 1) + '$ kG/m; $q^{tt} = 1{,}3\\cdot q^{tc} = ' + KT.fmtTex(qtt, 1) + '$ kG/m' },
          { title: 'Đặc trưng tiết diện', html: '$W = \\frac{' + p.a + '\\cdot ' + KT.fmtTex(p.d) + '^2}{6} = ' + KT.fmtTex(W, 2) + '$ cm³; $I = \\frac{' + p.a + '\\cdot ' + KT.fmtTex(p.d) + '^3}{12} = ' + KT.fmtTex(I, 2) + '$ cm⁴' },
          { title: 'Theo điều kiện bền', html: '$l_1 = \\sqrt{\\frac{10\\cdot ' + p.sig + '\\cdot ' + KT.fmtTex(W, 2) + '}{' + KT.fmtTex(qtt / 100, 3) + '}} = ' + KT.fmtTex(l1, 1) + '$ cm' },
          { title: 'Theo điều kiện biến dạng', html: '$l_2 = \\sqrt[3]{\\frac{128\\cdot 1{,}1\\cdot 10^5\\cdot ' + KT.fmtTex(I, 2) + '}{400\\cdot ' + KT.fmtTex(qtc / 100, 3) + '}} = ' + KT.fmtTex(l2, 1) + '$ cm' },
          { title: 'Chọn gông', html: '$l = ' + KT.fmtTex(l, 1) + '$ cm ⇒ chọn ' + lc + ' cm; số gông sơ bộ $n = \\lceil ' + KT.fmtTex(p.Hc * 100, 0) + '/' + lc + '\\rceil + 1 = ' + n + '$.' }
        ],
        answers: [
          { key: 'qtt', label: 'Tải tính toán trên một mặt ván q^tt', unit: 'kG/m', value: qtt, digits: 1 },
          { key: 'l1', label: 'l theo điều kiện bền', unit: 'cm', value: l1, digits: 1 },
          { key: 'l2', label: 'l theo điều kiện biến dạng', unit: 'cm', value: l2, digits: 1 }
        ],
        note: 'Thực tế áp lực ngang phân bố tam giác – hình thang theo chiều cao lớp đổ; lấy giá trị lớn nhất cho toàn bộ chiều cao là thiên về an toàn. Số gông chỉ để tham khảo.'
      };
    }
  },
  {
    id: 'c8-t15', chapter: 8, type: 'calc', code: 'T15', source: 'Slide Ch8 tr.42; TCVN 4453 Phụ lục A',
    title: 'Ván sàn: khoảng cách xà gồ và cột chống xà gồ',
    params: { hs: 12, d: 3, gg: 600, sig: 100, E: 110000, bx: 8, hx: 10 },
    random: function () {
      var x = KT.pick([[6, 8], [8, 10], [8, 12], [10, 12]]);
      return { hs: KT.rand(8, 20, 1), d: KT.pick([2.5, 3, 3.5]), gg: KT.pick([550, 600, 650]), sig: KT.pick([90, 100, 110, 120]), E: 110000, bx: x[0], hx: x[1] };
    },
    solve: function (p) {
      var h = p.hs / 100, dm = p.d / 100;
      var gv = p.gg * dm, gbt = 2500 * h, gct = 100 * h;
      var qtc = gv + gbt + gct + 250 + 200;
      var qtt = 1.1 * gv + 1.2 * (gbt + gct) + 1.3 * (250 + 200);
      var W = 100 * p.d * p.d / 6, I = 100 * Math.pow(p.d, 3) / 12;
      var l1 = Math.sqrt(10 * p.sig * W / (qtt / 100));
      var l2 = Math.pow(128 * p.E * I / (400 * qtc / 100), 1 / 3);
      var lx = Math.floor(Math.min(l1, l2) / 5) * 5;
      var gx = p.gg * (p.bx / 100) * (p.hx / 100);
      var Qtc = (gv + gbt + gct + 150 + 200) * lx / 100 + gx;
      var Qtt = (1.1 * gv + 1.2 * (gbt + gct) + 1.3 * (150 + 200)) * lx / 100 + 1.1 * gx;
      var Wx = p.bx * p.hx * p.hx / 6, Ix = p.bx * Math.pow(p.hx, 3) / 12;
      var c1 = Math.sqrt(10 * p.sig * Wx / (Qtt / 100));
      var c2 = Math.pow(128 * p.E * Ix / (400 * Qtc / 100), 1 / 3);
      var lc = Math.min(c1, c2);
      return {
        statement: '<p>Sàn BTCT dày ' + p.hs + ' cm. Ván sàn gỗ dày δ = ' + KT.fmt(p.d) + ' cm, kê lên xà gồ gỗ ' + p.bx + ' × ' + p.hx + ' cm; gỗ có γ_g = ' + p.gg + ' kG/m³, [σ] = ' + p.sig + ' kG/cm², E = 1,1·10⁵ kG/cm². Theo TCVN 4453 (người và dụng cụ: 250 daN/m² khi tính ván sàn, 150 daN/m² khi tính xà gồ; đầm rung 200 daN/m²; [f] = l/400), tính khoảng cách xà gồ và khoảng cách cột chống xà gồ.</p>',
        given: [['h_{s}', p.hs + ' cm'], ['\\delta', KT.fmt(p.d) + ' cm'], ['b \\times h_{xg}', p.bx + ' × ' + p.hx + ' cm'], ['\\gamma_{g}', p.gg + ' kG/m³'], ['[\\sigma]', p.sig + ' kG/cm²'], ['E', '1,1·10⁵ kG/cm²']],
        hints: [
          'Dải ván sàn rộng 1 m: ván (1,1), BT 2500h và cốt thép 100h (1,2), người 250 và đầm 200 (1,3).',
          'Khoảng cách xà gồ $l = \\min\\left(\\sqrt{10[\\sigma]W/q^{tt}},\\ \\sqrt[3]{128EI/(400q^{tc})}\\right)$, chọn tròn xuống bội số 5 cm.',
          'Xà gồ nhận tải dải rộng bằng khoảng cách xà gồ (người lấy 150) cộng bản thân; tính tương tự để ra khoảng cách cột chống.'
        ],
        steps: [
          { title: 'Tải trên ván sàn', html: 'Ván $' + KT.fmtTex(gv, 1) + '$; BT $' + KT.fmtTex(gbt, 0) + '$; cốt thép $' + KT.fmtTex(gct, 0) + '$; người 250; đầm 200 ⇒ $q^{tc} = ' + KT.fmtTex(qtc, 1) + '$, $q^{tt} = ' + KT.fmtTex(qtt, 1) + '$ kG/m²' },
          { title: 'Khoảng cách xà gồ', html: '$W = ' + KT.fmtTex(W, 1) + '$ cm³, $I = ' + KT.fmtTex(I, 1) + '$ cm⁴; $l_1 = ' + KT.fmtTex(l1, 1) + '$ cm; $l_2 = ' + KT.fmtTex(l2, 1) + '$ cm ⇒ chọn $l_{xg} = ' + lx + '$ cm' },
          { title: 'Tải trên xà gồ', html: '$q^{tc}_{xg} = ' + KT.fmtTex(Qtc, 1) + '$ kG/m; $q^{tt}_{xg} = ' + KT.fmtTex(Qtt, 1) + '$ kG/m (gồm bản thân xà gồ $' + KT.fmtTex(gx, 2) + '$ kG/m)' },
          { title: 'Khoảng cách cột chống', html: '$W_{xg} = ' + KT.fmtTex(Wx, 1) + '$ cm³, $I_{xg} = ' + KT.fmtTex(Ix, 1) + '$ cm⁴; theo bền $' + KT.fmtTex(c1, 1) + '$ cm; theo võng $' + KT.fmtTex(c2, 1) + '$ cm ⇒ $l_{cc} \\le ' + KT.fmtTex(lc, 1) + '$ cm' }
        ],
        answers: [
          { key: 'qtt', label: 'Tải tính toán ván sàn q^tt', unit: 'kG/m²', value: qtt, digits: 1 },
          { key: 'l1', label: 'Khoảng cách xà gồ theo bền', unit: 'cm', value: l1, digits: 1 },
          { key: 'l2', label: 'Khoảng cách xà gồ theo võng', unit: 'cm', value: l2, digits: 1 },
          { key: 'lcc', label: 'Khoảng cách cột chống lớn nhất', unit: 'cm', value: lc, digits: 1 }
        ],
        note: 'Slide chỉ nêu nguyên tắc tính (tr.42); tải trọng và hệ số lấy theo TCVN 4453 Phụ lục A. Còn phải kiểm tra cột chống chịu nén (tải người 100 daN/m²), web không tính phần này.'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 9. CÔNG TÁC CỐT THÉP (Slide Ch9 + TCVN 4453:1995 mục 4)
     =================================================================== */
  {
    id: 'c9-q1', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.3',
    question: 'Thép thanh tròn có gờ thuộc nhóm:',
    options: [
      { text: 'AI', correct: false, explain: 'AI là thép tròn trơn (thép cuộn).' },
      { text: 'AII, AIII', correct: true, explain: 'Đúng.' },
      { text: 'Chỉ thép dự ứng lực', correct: false, explain: 'Không đúng.' },
      { text: 'Thép sợi kéo nguội', correct: false, explain: 'Đó là phân loại theo cách chế tạo.' }
    ]
  },
  {
    id: 'c9-q2', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.5 – 6',
    question: 'Bản chất của gia cường nguội cốt thép là:',
    options: [
      { text: 'Nung nóng rồi tôi thép', correct: false, explain: 'Gia cường nguội không dùng nhiệt.' },
      { text: 'Cho thép chịu tải vượt quá giới hạn chảy để thu được thép có giới hạn đàn hồi tăng lên', correct: true, explain: 'Đúng.' },
      { text: 'Mạ kẽm bề mặt', correct: false, explain: 'Không đúng.' },
      { text: 'Tăng đường kính thanh thép', correct: false, explain: 'Gia cường nguội thường làm giảm tiết diện.' }
    ]
  },
  {
    id: 'c9-q3', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.8',
    question: 'Kéo nguội thép áp dụng cho thanh có đường kính và cho hiệu quả:',
    options: [
      { text: 'd < 22 mm; Δl = 3 – 8%; cường độ tăng 20 – 30%', correct: true, explain: 'Đúng theo slide.' },
      { text: 'd ≥ 25 mm; cường độ tăng 25%', correct: false, explain: 'Đó là dập nguội.' },
      { text: 'd < 10 mm; Δl = 20 – 30%', correct: false, explain: 'Đó là chuốt nguội.' },
      { text: 'Mọi đường kính; cường độ tăng 50%', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q4', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.10',
    question: 'Ngoài tăng cường độ khoảng 25%, dập nguội còn làm độ dính bám tăng:',
    options: [
      { text: '1,1 – 1,3 lần', correct: false, explain: 'Không đúng.' },
      { text: '1,7 – 2,4 lần', correct: true, explain: 'Đúng.' },
      { text: '3 – 4 lần', correct: false, explain: 'Không đúng.' },
      { text: 'Không đổi', correct: false, explain: 'Dập nguội tạo các vết dập nên tăng dính bám.' }
    ]
  },
  {
    id: 'c9-q5', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.11',
    question: 'Chuốt nguội áp dụng cho:',
    options: [
      { text: 'Thép AI, AII đường kính nhỏ hơn 10 mm', correct: true, explain: 'Đúng.' },
      { text: 'Thép AIII đường kính lớn hơn 22 mm', correct: false, explain: 'Không đúng.' },
      { text: 'Thép dự ứng lực', correct: false, explain: 'Không đúng.' },
      { text: 'Thép AI φ ≥ 25 mm', correct: false, explain: 'Đó là dập nguội.' }
    ]
  },
  {
    id: 'c9-q6', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.15',
    question: 'Khi uốn thép 90°, thanh thép dãn dài thêm:',
    options: [
      { text: '0,5d', correct: false, explain: '0,5d khi uốn 45°.' },
      { text: '1d', correct: true, explain: 'Đúng.' },
      { text: '1,5d', correct: false, explain: '1,5d khi uốn 180°.' },
      { text: '2d', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q7', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.16',
    question: 'Cắt cốt thép đường kính 16 mm bằng phương pháp thủ công thì dùng:',
    options: [
      { text: 'Kéo', correct: false, explain: 'Kéo chỉ cho thép ≤ 8 mm.' },
      { text: 'Đục và búa', correct: true, explain: 'Đúng: thép ≤ 18 mm.' },
      { text: 'Bắt buộc máy cắt', correct: false, explain: 'Máy cắt, máy hàn, cưa cho thép > 18 mm.' },
      { text: 'Bẻ bằng tay', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q8', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.16',
    question: 'Khi cắt hàng loạt, vì sao thanh chuẩn phải dùng từ đầu đến cuối?',
    options: [
      { text: 'Để tiết kiệm thép', correct: false, explain: 'Không phải lý do chính.' },
      { text: 'Để tránh sai số cộng dồn', correct: true, explain: 'Đúng.' },
      { text: 'Để thép không bị rỉ', correct: false, explain: 'Không liên quan.' },
      { text: 'Theo quy định an toàn', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q9', chapter: 9, type: 'mcq', source: 'TCVN 4453 mục 4.2.1',
    question: 'Theo TCVN 4453, cắt và uốn cốt thép:',
    options: [
      { text: 'Có thể dùng hàn hơi để cắt và nung để uốn', correct: false, explain: 'Không đúng.' },
      { text: 'Chỉ được thực hiện bằng phương pháp cơ học', correct: true, explain: 'Đúng theo mục 4.2.1.' },
      { text: 'Bắt buộc dùng máy CNC', correct: false, explain: 'Không đúng.' },
      { text: 'Tùy chọn của nhà thầu', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q10', chapter: 9, type: 'mcq', source: 'TCVN 4453 mục 4.1.5',
    question: 'Thanh thép bị bẹp, giảm tiết diện được phép dùng bình thường nếu mức giảm không vượt quá:',
    options: [
      { text: '2% đường kính', correct: true, explain: 'Đúng; vượt thì dùng theo tiết diện thực còn lại.' },
      { text: '5% đường kính', correct: false, explain: 'Không đúng.' },
      { text: '10% diện tích', correct: false, explain: 'Không đúng.' },
      { text: 'Không cho phép giảm', correct: false, explain: 'Cho phép tối đa 2%.' }
    ]
  },
  {
    id: 'c9-q11', chapter: 9, type: 'mcq', source: 'TCVN 4453 mục 4.4.1',
    question: 'Trên một mặt cắt ngang, tỷ lệ diện tích cốt thép chịu lực được nối buộc tối đa với thép có gờ là:',
    options: [
      { text: '25%', correct: false, explain: '25% là với thép tròn trơn.' },
      { text: '50%', correct: true, explain: 'Đúng.' },
      { text: '75%', correct: false, explain: 'Không đúng.' },
      { text: '100%', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q12', chapter: 9, type: 'mcq', source: 'TCVN 4453 Bảng 7',
    question: 'Chiều dài nối buộc thép có gờ cán nóng ở vùng chịu kéo của dầm là:',
    options: [
      { text: '20d', correct: false, explain: '20d cho vùng chịu nén.' },
      { text: '30d', correct: false, explain: '30d cho vùng kéo của kết cấu khác.' },
      { text: '40d', correct: true, explain: 'Đúng.' },
      { text: '45d', correct: false, explain: '45d cho thép kéo nguội.' }
    ]
  },
  {
    id: 'c9-q13', chapter: 9, type: 'mcq', source: 'TCVN 4453 mục 4.4.2',
    question: 'Khi nối buộc ở vùng chịu kéo:',
    options: [
      { text: 'Thép tròn trơn phải uốn móc; thép có gờ không uốn móc', correct: true, explain: 'Đúng.' },
      { text: 'Mọi loại thép đều phải uốn móc', correct: false, explain: 'Thép có gờ không uốn móc.' },
      { text: 'Không thép nào uốn móc', correct: false, explain: 'Thép tròn trơn phải uốn móc.' },
      { text: 'Chỉ thép kéo nguội uốn móc', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q14', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.22',
    question: 'Phương pháp nối bắt buộc với cốt thép đường kính lớn hơn 16 mm (theo slide) là:',
    options: [
      { text: 'Nối buộc', correct: false, explain: 'Nối buộc cho thép ≤ 16 mm.' },
      { text: 'Nối hàn', correct: true, explain: 'Đúng.' },
      { text: 'Nối chồng không buộc', correct: false, explain: 'Không đúng.' },
      { text: 'Dán keo', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q15', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.24',
    question: 'Hàn tiếp điểm thường dùng để:',
    options: [
      { text: 'Hàn lưới, khung cho thép đường kính ≤ 10 mm', correct: true, explain: 'Đúng theo slide (TCVN: thép kéo nguội < 10 mm, cán nóng < 12 mm).' },
      { text: 'Nối dài thép d > 25 mm', correct: false, explain: 'Không đúng.' },
      { text: 'Hàn chi tiết đặt sẵn', correct: false, explain: 'Đó là hàn hồ quang.' },
      { text: 'Hàn thanh chịu nén φ ≥ 12 mm', correct: false, explain: 'Đó là hàn đối đầu.' }
    ]
  },
  {
    id: 'c9-q16', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.27',
    question: 'Trong hàn hồ quang, điện áp được hạ từ 380 V xuống còn:',
    options: [
      { text: '3 – 9 V', correct: false, explain: 'Hàn tiếp điểm.' },
      { text: '1,2 – 9 V', correct: false, explain: 'Hàn đối đầu.' },
      { text: '40 – 60 V', correct: true, explain: 'Đúng.' },
      { text: '220 V', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c9-q17', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.37 – 38',
    question: 'Nhược điểm của nối cốt thép bằng dập ép ống là:',
    options: [
      { text: 'Cốt thép làm việc lệch tâm', correct: false, explain: 'Ngược lại, thép làm việc đồng tâm.' },
      { text: 'Giá thành cao, yêu cầu tay nghề và thép ống có tính cơ lý đặc biệt', correct: true, explain: 'Đúng.' },
      { text: 'Tốn thép hơn nối buộc', correct: false, explain: 'Dập ép ống tiết kiệm thép.' },
      { text: 'Khó kiểm tra chất lượng', correct: false, explain: 'Dễ kiểm tra.' }
    ]
  },
  {
    id: 'c9-q18', chapter: 9, type: 'mcq', source: 'TCVN 4453 mục 4.6.4',
    question: 'Khi lắp dựng, số điểm giao nhau của cốt thép phải buộc hoặc hàn đính tối thiểu là:',
    options: [
      { text: '25%, xen kẽ', correct: false, explain: 'Không đủ.' },
      { text: '50%, xen kẽ; góc đai với thép chịu lực 100%', correct: true, explain: 'Đúng.' },
      { text: '100% mọi điểm', correct: false, explain: 'Chỉ góc đai bắt buộc 100%.' },
      { text: 'Không quy định', correct: false, explain: 'Sai.' }
    ]
  },
  {
    id: 'c9-q19', chapter: 9, type: 'mcq', source: 'TCVN 4453 mục 4.6.3',
    question: 'Khoảng cách giữa các con kê cốt thép không lớn hơn:',
    options: [
      { text: '0,5 m', correct: false, explain: 'Không đúng.' },
      { text: '1 m một điểm kê', correct: true, explain: 'Đúng.' },
      { text: '2 m', correct: false, explain: 'Không đúng.' },
      { text: '3 – 6 m', correct: false, explain: 'Đó là con kê lồng thép cọc nhồi.' }
    ]
  },
  {
    id: 'c9-q20', chapter: 9, type: 'mcq', source: 'Slide Ch9 tr.42',
    question: 'Phương pháp đặt cốt thép cho phép lắp nhanh, giảm tối đa công nhân nhưng cần phương tiện cẩu lắp là:',
    options: [
      { text: 'Đặt từng thanh', correct: false, explain: 'Tốn nhiều lao động.' },
      { text: 'Đặt từng phần', correct: false, explain: 'Giảm lao động nhưng khó cẩu.' },
      { text: 'Đặt toàn bộ', correct: true, explain: 'Đúng.' },
      { text: 'Đặt xen kẽ', correct: false, explain: 'Không có phương pháp này.' }
    ]
  },
  {
    id: 'c9-o1', chapter: 9, type: 'order', source: 'Slide Ch9 tr.2',
    question: 'Sắp xếp các công đoạn của dây chuyền công nghệ cốt thép:',
    steps: ['Nắn thẳng', 'Gia cường', 'Đo và cắt', 'Uốn', 'Lắp đặt', 'Nghiệm thu'],
    explain: 'Theo slide Ch9 tr.2.'
  },
  {
    id: 'c9-o2', chapter: 9, type: 'order', source: 'Slide Ch9 tr.13 – 17',
    question: 'Sắp xếp trình tự gia công cốt thép thủ công:',
    steps: ['Nắn thẳng', 'Cạo rỉ', 'Đo lấy mốc (tính độ dãn khi uốn)', 'Cắt thép', 'Uốn thép'],
    explain: 'Theo slide Ch9 tr.13 – 17.'
  },
  {
    id: 'c9-o3', chapter: 9, type: 'order', source: 'Slide Ch9 tr.23',
    question: 'Sắp xếp các bước của hàn tiếp điểm:',
    steps: [
      'Hạ điện áp từ 380 V xuống 3 – 9 V bằng máy biến thế',
      'Đặt hai thanh thép tiếp xúc tại vị trí hàn, kẹp giữa 2 cực C1, C2',
      'Đóng mạch, dòng điện phóng qua làm 2 thanh nung đỏ',
      'Ép mạnh hai cực hàn để 2 thanh dính chặt'
    ],
    explain: 'Theo slide Ch9 tr.23.'
  },
  {
    id: 'c9-e1', chapter: 9, type: 'essay', source: 'Slide Ch9 tr.20 – 38; TCVN 4453 mục 4.3 – 4.4; File giải đề',
    question: 'So sánh nối buộc và nối hàn cốt thép (nguyên lý, ưu nhược điểm, phạm vi, yêu cầu kỹ thuật).',
    answer: '<p><b>Nối buộc</b>: chồng 2 thanh, buộc dây thép mềm 1 mm ít nhất 3 điểm; chỉ chịu lực khi BT đạt cường độ; dùng cho thép ≤ 16 mm (slide), kết cấu nằm ngang. Yêu cầu: không nối ở chỗ chịu lực lớn, chỗ uốn; ≤ 25% (thép trơn) / 50% (thép gờ) trên mặt cắt; L ≥ 250 mm (kéo), 200 mm (nén) trong khung, lưới và ≥ Bảng 7 (40d / 30d / 20d / 30d với thép trơn…); thép trơn vùng kéo phải uốn móc.</p><p><b>Nối hàn</b>: chịu lực ngay; bắt buộc với thép &gt; 16 mm; nhiệt năng Q = 3,61I²Rt. Hàn tiếp điểm (3 – 9 V; khung, lưới ≤ 10 mm), hàn đối đầu (1,2 – 9 V, ép 200 – 600 kg/cm²; thanh chịu nén φ ≥ 12 mm), hàn hồ quang (40 – 60 V; nối dài thép cán nóng &gt; 8 mm, chi tiết đặt sẵn). Mối hàn nhẵn, không cháy, không đứt quãng; kiểm tra lô 100 mối: 5% (≥ 5 mẫu), 3 mẫu kéo, 3 mẫu uốn.</p>'
  },
  {
    id: 'c9-e2', chapter: 9, type: 'essay', source: 'Slide Ch9 tr.39 – 43; TCVN 4453 mục 4.6 – 4.7',
    question: 'Trình bày yêu cầu lắp dựng, các phương pháp đặt và nội dung nghiệm thu cốt thép.',
    answer: '<ol><li>Yêu cầu: lắp trước không cản trở lắp sau; ổn định vị trí khi đổ BT; đúng chủng loại, kích thước, khoảng cách, số thanh; đủ lớp bảo vệ; buộc/hàn ≥ 50% điểm giao, góc đai 100%; con kê ≤ 1 m/điểm.</li><li>Phương pháp đặt: từng thanh (nhiều lao động; móng, sàn, dầm, cột); từng phần (khó cẩu; móng, vách, sàn); toàn bộ (nhanh, cần cẩu; cột, dầm, sàn).</li><li>Nghiệm thu: chủng loại, số lượng, kích thước, vệ sinh, con kê, độ ổn định; hồ sơ thay đổi cốt thép, kết quả thử mẫu thép và mối hàn, biên bản nghiệm thu, nhật ký công trình; sai lệch theo Bảng 4, 5, 6, 9 TCVN 4453.</li></ol>'
  },
  {
    id: 'c9-t16', chapter: 9, type: 'calc', code: 'T16', source: 'Slide Ch9 tr.15, 21; TCVN 4453 mục 4.4, Bảng 7',
    title: 'Chiều dài nối buộc và chiều dài cắt thanh thép có uốn',
    params: { d: 18, loai: 1, vung: 0, khung: 0, L: 6200, n45: 2, n90: 2, n180: 0 },
    random: function () {
      var loai = KT.pick([0, 1, 2]);
      var vung = KT.pick([0, 1, 2, 3]);
      if (loai === 1 && vung === 2) vung = 3;
      var r = {
        d: KT.pick([10, 12, 14, 16, 18, 20, 22, 25]), loai: loai, vung: vung, khung: KT.pick([0, 1]),
        L: KT.rand(3000, 9000, 50), n45: KT.pick([0, 2]), n90: KT.pick([0, 1, 2]), n180: KT.pick([0, 2])
      };
      if (r.n45 + r.n90 + r.n180 === 0) { r.n90 = 2; }
      return r;
    },
    solve: function (p) {
      var bang = [[40, 30, 20, 30], [40, 30, 0, 20], [45, 35, 20, 30]];
      var tenLoai = ['thép trơn cán nóng', 'thép có gờ cán nóng', 'thép kéo nguội'][p.loai];
      var tenVung = ['vùng chịu kéo của dầm (tường)', 'vùng chịu kéo của kết cấu khác', 'vùng chịu nén, đầu thép có móc', 'vùng chịu nén, đầu thép không có móc'][p.vung];
      var k = bang[p.loai][p.vung];
      var keo = p.vung < 2;
      var Lb = k * p.d;
      var Lmin = p.khung ? (keo ? 250 : 200) : 0;
      var Ln = Math.max(Lb, Lmin);
      var dan = p.d * (0.5 * p.n45 + 1 * p.n90 + 1.5 * p.n180);
      var Lc = p.L - dan;
      return {
        statement: '<p>(a) Nối buộc ' + tenLoai + ' đường kính d = ' + p.d + ' mm ở ' + tenVung + (p.khung ? ', thanh chịu lực trong khung, lưới cốt thép' : '') + '. Xác định chiều dài nối buộc tối thiểu theo TCVN 4453. (b) Thanh thép cùng đường kính có tổng chiều dài các đoạn theo hình dạng thiết kế ΣL = ' + KT.fmt(p.L) + ' mm, gồm ' + p.n45 + ' chỗ uốn 45°, ' + p.n90 + ' chỗ uốn 90°, ' + p.n180 + ' móc uốn 180°. Tính chiều dài cần cắt có kể đến độ dãn dài khi uốn.</p>',
        given: [['d', p.d + ' mm'], ['\\sum L', KT.fmt(p.L) + ' mm'], ['n_{45}', String(p.n45)], ['n_{90}', String(p.n90)], ['n_{180}', String(p.n180)]],
        hints: [
          'Tra Bảng 7 TCVN 4453 theo loại thép và vùng làm việc; trong khung, lưới thêm điều kiện ≥ 250 mm (kéo) và ≥ 200 mm (nén).',
          'Độ dãn khi uốn: 45° là 0,5d; 90° là 1d; 180° là 1,5d.',
          '$L_{\\text{cắt}} = \\sum L - d(0{,}5n_{45} + n_{90} + 1{,}5n_{180})$.'
        ],
        steps: [
          { title: 'Tra Bảng 7', html: tenLoai + ', ' + tenVung + ': $' + k + 'd = ' + k + '\\cdot ' + p.d + ' = ' + Lb + '$ mm' },
          { title: 'Điều kiện khung, lưới', html: p.khung ? ('Thanh trong khung, lưới: $L \\ge ' + Lmin + '$ mm ⇒ $L_{\\text{nối}} = \\max(' + Lb + ';\\,' + Lmin + ') = ' + Ln + '$ mm') : ('Không phải khung, lưới ⇒ $L_{\\text{nối}} = ' + Ln + '$ mm') },
          { title: 'Tổng độ dãn khi uốn', html: '$\\Delta = ' + p.d + '(0{,}5\\cdot ' + p.n45 + ' + 1\\cdot ' + p.n90 + ' + 1{,}5\\cdot ' + p.n180 + ') = ' + KT.fmtTex(dan, 1) + '$ mm' },
          { title: 'Chiều dài cắt', html: '$L_{\\text{cắt}} = ' + KT.fmtTex(p.L) + ' - ' + KT.fmtTex(dan, 1) + ' = ' + KT.fmtTex(Lc, 1) + '$ mm' }
        ],
        answers: [
          { key: 'Ln', label: 'Chiều dài nối buộc tối thiểu', unit: 'mm', value: Ln, digits: 0 },
          { key: 'dan', label: 'Tổng độ dãn dài khi uốn', unit: 'mm', value: dan, digits: 1 },
          { key: 'Lc', label: 'Chiều dài cắt', unit: 'mm', value: Lc, digits: 1 }
        ],
        note: 'Thép có gờ không uốn móc nên Bảng 7 để trống ô “nén – có móc” (slide ghi 20d). Mỗi mặt cắt không nối quá 25% (thép trơn) / 50% (thép gờ) diện tích thép chịu lực.'
      };
    }
  },
  {
    id: 'c9-t16b', chapter: 9, type: 'calc', code: 'T16b', source: 'Slide Ch9 tr.8, 10, 11',
    title: 'Các chỉ tiêu gia cường nguội cốt thép',
    params: { l0: 6.00, l1: 6.36, phi: 28, dd: 24.6, D0: 8, D1: 7.2 },
    random: function () {
      var l0 = KT.rand(5.0, 11.7, 0.1);
      var phi = KT.pick([25, 28, 32]);
      var D0 = KT.pick([6, 8, 9]);
      return { l0: l0, l1: KT.round(l0 * (1 + KT.rand(0.03, 0.09, 0.005)), 3), phi: phi, dd: KT.round(phi * (1 - KT.rand(0.10, 0.14, 0.005)), 1), D0: D0, D1: KT.round(D0 * Math.sqrt(1 - KT.rand(0.10, 0.20, 0.01)), 2) };
    },
    solve: function (p) {
      var dl = (p.l1 - p.l0) / p.l1 * 100;
      var de = (p.phi - p.dd) / p.phi * 100;
      var F0 = Math.PI * p.D0 * p.D0 / 4, F = Math.PI * p.D1 * p.D1 / 4;
      var dF = (F0 - F) / F0 * 100;
      return {
        statement: '<p>(a) Kéo nguội một thanh thép dài l₀ = ' + KT.fmt(p.l0) + ' m, sau khi kéo dài l₁ = ' + KT.fmt(p.l1, 3) + ' m. (b) Dập nguội thép φ' + p.phi + ', đường kính tại vị trí dập d = ' + KT.fmt(p.dd) + ' mm. (c) Chuốt nguội sợi thép đường kính ' + KT.fmt(p.D0) + ' mm thành ' + KT.fmt(p.D1) + ' mm. Tính Δl, hệ số biến dạng δ và ΔF theo công thức của slide; nhận xét so với khoảng khuyến nghị.</p>',
        given: [['l_0', KT.fmt(p.l0) + ' m'], ['l_1', KT.fmt(p.l1, 3) + ' m'], ['\\phi', p.phi + ' mm'], ['d', KT.fmt(p.dd) + ' mm'], ['D_0 \\to D', KT.fmt(p.D0) + ' → ' + KT.fmt(p.D1) + ' mm']],
        hints: [
          '$\\Delta l = \\frac{l_1 - l_0}{l_1}100\\%$ (khuyến nghị 3 – 8%).',
          '$\\delta = \\frac{\\phi - d}{\\phi}100\\%$ (10 – 14%).',
          '$\\Delta F = \\frac{F_0 - F}{F_0}100\\%$ (10 – 20%).'
        ],
        steps: [
          { title: 'Kéo nguội', html: '$\\Delta l = \\frac{' + KT.fmtTex(p.l1, 3) + ' - ' + KT.fmtTex(p.l0) + '}{' + KT.fmtTex(p.l1, 3) + '}\\cdot 100\\% = ' + KT.fmtTex(dl, 2) + '\\%$ ' + (dl >= 3 && dl <= 8 ? '(trong khoảng 3 – 8%)' : '(ngoài khoảng 3 – 8%)') },
          { title: 'Dập nguội', html: '$\\delta = \\frac{' + p.phi + ' - ' + KT.fmtTex(p.dd) + '}{' + p.phi + '}\\cdot 100\\% = ' + KT.fmtTex(de, 2) + '\\%$ ' + (de >= 10 && de <= 14 ? '(trong khoảng 10 – 14%)' : '(ngoài khoảng 10 – 14%)') },
          { title: 'Chuốt nguội', html: '$F_0 = ' + KT.fmtTex(F0, 2) + '$ mm², $F = ' + KT.fmtTex(F, 2) + '$ mm²; $\\Delta F = ' + KT.fmtTex(dF, 2) + '\\%$ ' + (dF >= 10 && dF <= 20 ? '(trong khoảng 10 – 20%)' : '(ngoài khoảng 10 – 20%)') }
        ],
        answers: [
          { key: 'dl', label: 'Độ dãn dài tương đối Δl', unit: '%', value: dl, digits: 2 },
          { key: 'de', label: 'Hệ số biến dạng dập nguội δ', unit: '%', value: de, digits: 2 },
          { key: 'dF', label: 'Mức giảm tiết diện ΔF', unit: '%', value: dF, digits: 2 }
        ],
        note: 'Công thức Δl lấy đúng như slide (mẫu số l₁).'
      };
    }
  },
/* ===================================================================
     CHƯƠNG 10. CÔNG TÁC BÊ TÔNG (Slide Ch10 + TCVN 4453:1995 mục 6)
     =================================================================== */
  {
    id: 'c10-q1', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.3',
    question: 'Yêu cầu nào KHÔNG đúng với vữa bê tông?',
    options: [
      { text: 'Đều, đồng nhất, đúng thiết kế', correct: false, explain: 'Đây là yêu cầu đúng.' },
      { text: 'Tỉ lệ N/X không đổi', correct: false, explain: 'Đây là yêu cầu đúng.' },
      { text: 'Thời gian trộn, vận chuyển, đổ, đầm nhỏ hơn thời gian ninh kết của xi măng', correct: false, explain: 'Đây là yêu cầu đúng.' },
      { text: 'Được tăng nước tùy ý để dễ đổ', correct: true, explain: 'Sai: phải giữ tỉ lệ N/X không đổi.' }
    ]
  },
  {
    id: 'c10-q2', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.6',
    question: 'Trộn BT thủ công muốn đạt chất lượng như trộn máy thì phải tốn thêm:',
    options: [
      { text: '5% xi măng', correct: false, explain: 'Không đúng.' },
      { text: '10% xi măng', correct: false, explain: 'Không đúng.' },
      { text: '15% xi măng', correct: true, explain: 'Đúng theo slide.' },
      { text: '25% xi măng', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c10-q3', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.8; TCVN 4453 mục 6.2.5',
    question: 'Trình tự đổ vật liệu vào máy trộn là:',
    options: [
      { text: 'Đổ toàn bộ nước trước rồi mới cho xi măng', correct: false, explain: 'Chỉ đổ 15 – 20% nước trước.' },
      { text: 'Đổ 15 – 20% nước, rồi xi măng và cốt liệu cùng lúc, đổ dần liên tục phần nước còn lại', correct: true, explain: 'Đúng.' },
      { text: 'Đổ xi măng, cát, đá khô trộn 5 phút rồi mới cho nước', correct: false, explain: 'Đó gần với trộn thủ công.' },
      { text: 'Đổ đá và nước quay 5 phút trước mỗi mẻ', correct: false, explain: 'Chỉ làm sau mỗi 2 giờ để chống bám dính.' }
    ]
  },
  {
    id: 'c10-q4', chapter: 10, type: 'mcq', source: 'TCVN 4453 Bảng 13',
    question: 'Thời gian trộn tối thiểu một mẻ BT độ sụt 6 cm trong máy 750 lít là:',
    options: [
      { text: '1,0 phút', correct: false, explain: 'Máy < 500 l.' },
      { text: '1,5 phút', correct: true, explain: 'Đúng: sụt > 50 mm, máy 500 – 1000 l.' },
      { text: '2,0 phút', correct: false, explain: 'Máy > 1000 l hoặc sụt 10 – 50 mm.' },
      { text: '2,5 phút', correct: false, explain: 'Sụt < 10 mm.' }
    ]
  },
  {
    id: 'c10-q5', chapter: 10, type: 'mcq', source: 'TCVN 4453 Bảng 14',
    question: 'Nhiệt độ 25°C, BT không phụ gia, thời gian vận chuyển cho phép là:',
    options: [
      { text: '30 phút', correct: false, explain: 'Áp dụng khi > 30°C.' },
      { text: '45 phút', correct: true, explain: 'Đúng: 20 – 30°C.' },
      { text: '60 phút', correct: false, explain: 'Áp dụng 10 – 20°C.' },
      { text: '90 phút', correct: false, explain: 'Áp dụng 5 – 10°C.' }
    ]
  },
  {
    id: 'c10-q6', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.14; TCVN 4453 mục 6.3.4',
    question: 'Khi chở BT bằng ô tô ben tự đổ, chiều dày lớp BT trong thùng xe phải:',
    options: [
      { text: 'Nhỏ hơn 20 cm', correct: false, explain: 'Không đúng.' },
      { text: 'Lớn hơn 40 cm', correct: true, explain: 'Đúng; để tránh phân tầng.' },
      { text: 'Đúng 1 m', correct: false, explain: 'Không đúng.' },
      { text: 'Không quy định', correct: false, explain: 'Có quy định.' }
    ]
  },
  {
    id: 'c10-q7', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.31',
    question: 'Với công trình trên 7 tầng, vận chuyển BT bằng:',
    options: [
      { text: 'Bơm di động', correct: false, explain: 'Bơm di động cho ≤ 7 tầng.' },
      { text: 'Bơm cố định', correct: true, explain: 'Đúng.' },
      { text: 'Giàn đội', correct: false, explain: 'Chỉ ≤ 3 tầng.' },
      { text: 'Cần trục thiếu nhi', correct: false, explain: 'Thường ≤ 4 tầng.' }
    ]
  },
  {
    id: 'c10-q8', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.31',
    question: 'Bơm bê tông không được dừng quá:',
    options: [
      { text: '30 phút', correct: false, explain: 'Không đúng.' },
      { text: '2 giờ', correct: true, explain: 'Đúng; rửa ống sau khi dùng.' },
      { text: '4 giờ', correct: false, explain: 'Không đúng.' },
      { text: '24 giờ', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c10-q9', chapter: 10, type: 'mcq', source: 'TCVN 4453 mục 6.4.2; Slide Ch10 tr.33',
    question: 'Theo TCVN 4453, chiều cao rơi tự do của hỗn hợp BT khi đổ không vượt quá:',
    options: [
      { text: '1,0 m', correct: false, explain: 'Không đúng.' },
      { text: '1,5 m', correct: true, explain: 'Đúng theo TCVN 6.4.2 (slide ghi 2,5 m; web theo TCVN).' },
      { text: '2,5 m', correct: false, explain: 'Đây là trị số slide, khác TCVN.' },
      { text: '5 m', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c10-q10', chapter: 10, type: 'mcq', source: 'TCVN 4453 mục 6.4.3',
    question: 'Đổ BT với chiều cao rơi trên 10 m phải dùng:',
    options: [
      { text: 'Máng nghiêng', correct: false, explain: 'Không đủ.' },
      { text: 'Ống vòi voi có thiết bị chấn động', correct: true, explain: 'Đúng.' },
      { text: 'Đổ trực tiếp', correct: false, explain: 'Gây phân tầng.' },
      { text: 'Xe cút kít', correct: false, explain: 'Không liên quan.' }
    ]
  },
  {
    id: 'c10-q11', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.36',
    question: 'Nguyên tắc “đổ từ xa về gần” nhằm mục đích:',
    options: [
      { text: 'Tránh phân tầng', correct: false, explain: 'Đó là mục đích nguyên tắc chiều cao rơi.' },
      { text: 'Người và phương tiện không đi lại trên BT vừa đổ', correct: true, explain: 'Đúng.' },
      { text: 'Tăng năng suất máy trộn', correct: false, explain: 'Không đúng.' },
      { text: 'Giảm áp lực ngang lên ván khuôn', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c10-q12', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.38',
    question: 'Diện tích cần đổ F₀ lớn hơn diện tích cho phép đổ liên tục F, kết cấu có chiều cao lớn thì dùng sơ đồ:',
    options: [
      { text: 'Xếp chồng', correct: false, explain: 'Xếp chồng khi F₀ < F.' },
      { text: 'Bậc thang', correct: true, explain: 'Đúng.' },
      { text: 'Lớp xiên', correct: false, explain: 'Lớp xiên khi F₀ > F nhưng chiều cao nhỏ.' },
      { text: 'Ô cờ', correct: false, explain: 'Ô cờ là sơ đồ đầm.' }
    ]
  },
  {
    id: 'c10-q13', chapter: 10, type: 'mcq', source: 'TCVN 4453 mục 6.4.10',
    question: 'Đổ BT dầm, bản toàn khối với cột: sau khi đổ xong cột cần dừng lại:',
    options: [
      { text: '15 – 30 phút', correct: false, explain: 'Không đúng.' },
      { text: '1 – 2 giờ để BT co ngót ban đầu', correct: true, explain: 'Đúng theo TCVN 6.4.10.' },
      { text: '20 – 24 giờ', correct: false, explain: 'Đó là thời gian mạch ngừng thích hợp.' },
      { text: '7 ngày', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c10-q14', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.41',
    question: 'Thời gian ngừng thích hợp nhất cho mạch ngừng thi công là:',
    options: [
      { text: '1 – 2 h', correct: false, explain: 'Không đúng.' },
      { text: '4 – 10 h', correct: false, explain: '4 – 10 giờ là thời điểm làm nhám mặt BT theo TCVN.' },
      { text: '20 – 24 h', correct: true, explain: 'Đúng.' },
      { text: '7 ngày', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c10-q15', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.44; TCVN 4453 mục 6.6.7',
    question: 'Sàn sườn đổ BT theo hướng song song với dầm phụ thì mạch ngừng đặt:',
    options: [
      { text: 'Trong hai khoảng 1/4 nhịp', correct: false, explain: 'Đó là khi đổ song song dầm chính.' },
      { text: 'Trong đoạn 1/3 giữa nhịp (1/3L – 2/3L)', correct: true, explain: 'Đúng.' },
      { text: 'Tại gối', correct: false, explain: 'Gối có lực cắt lớn.' },
      { text: 'Bất kỳ, song song cạnh ngắn', correct: false, explain: 'Đó là sàn phẳng không sườn.' }
    ]
  },
  {
    id: 'c10-q16', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.42; TCVN 4453 mục 6.6.3',
    question: 'Mạch ngừng thẳng đứng được cấu tạo bằng:',
    options: [
      { text: 'Lưới thép mắt 5 – 10 mm có khuôn chắn', correct: true, explain: 'Đúng.' },
      { text: 'Ván gỗ dày 3 cm', correct: false, explain: 'Không đúng.' },
      { text: 'Bao tải', correct: false, explain: 'Không đúng.' },
      { text: 'Gioăng cao su', correct: false, explain: 'Không theo slide, TCVN.' }
    ]
  },
  {
    id: 'c10-q17', chapter: 10, type: 'mcq', source: 'TCVN 4453 Bảng 18',
    question: 'BT xi măng Poóclăng không phụ gia, nhiệt độ trong khối 25°C, thời gian ngừng cho phép là:',
    options: [
      { text: '60 phút', correct: false, explain: 'Khi > 30°C.' },
      { text: '90 phút', correct: true, explain: 'Đúng: 20 – 30°C.' },
      { text: '120 phút', correct: false, explain: 'Đó là XM Poóclăng – xỉ, puzolan ở 20 – 30°C.' },
      { text: '135 phút', correct: false, explain: 'Khi 10 – 20°C.' }
    ]
  },
  {
    id: 'c10-q18', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.53',
    question: 'Bố trí đầm dùi theo sơ đồ tam giác đều thì cạnh tam giác bằng:',
    options: [
      { text: '1,5R', correct: false, explain: '1,5R là sơ đồ ô cờ (và bước tối đa theo TCVN).' },
      { text: '1,7 – 1,8R', correct: true, explain: 'Đúng theo slide; năng suất cao hơn ô cờ.' },
      { text: '2R', correct: false, explain: '2R là khoảng cách tới chỗ đổ tiếp l₂.' },
      { text: '0,5R', correct: false, explain: '0,5R là khoảng cách tới ván khuôn l₁.' }
    ]
  },
  {
    id: 'c10-q19', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.55, 58',
    question: 'Thời gian đầm tại một vị trí của đầm dùi và đầm bàn lần lượt là:',
    options: [
      { text: '15 – 60 s và 30 – 50 s', correct: true, explain: 'Đúng.' },
      { text: '30 – 50 s và 15 – 60 s', correct: false, explain: 'Đảo ngược.' },
      { text: '5 – 8 s và 10 s', correct: false, explain: '5 – 8 s là thời gian dịch chuyển đầm dùi.' },
      { text: '2 – 3 phút', correct: false, explain: 'Quá lâu.' }
    ]
  },
  {
    id: 'c10-q20', chapter: 10, type: 'mcq', source: 'TCVN 4453 Bảng 16',
    question: 'Đầm bàn cho sàn có cốt thép kép, chiều dày mỗi lớp đổ không quá:',
    options: [
      { text: '12 cm', correct: true, explain: 'Đúng.' },
      { text: '20 cm', correct: false, explain: '20 cm cho kết cấu không thép hoặc thép đơn.' },
      { text: '1,25 chiều dài phần công tác', correct: false, explain: 'Đó là đầm dùi.' },
      { text: '40 cm', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c10-q21', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.51',
    question: 'Đầm cơ giới so với đầm thủ công tiết kiệm được khoảng bao nhiêu xi măng?',
    options: [
      { text: '5%', correct: false, explain: 'Không đúng.' },
      { text: '10 – 15%', correct: true, explain: 'Đúng; nhờ đầm được vữa có độ sụt nhỏ hơn.' },
      { text: '25%', correct: false, explain: 'Không đúng.' },
      { text: 'Không tiết kiệm', correct: false, explain: 'Sai.' }
    ]
  },
  {
    id: 'c10-q22', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.62',
    question: 'Không được đi lại, kê giáo lên BT khi BT chưa đạt cường độ:',
    options: [
      { text: '10 kG/cm²', correct: false, explain: 'Không đúng.' },
      { text: '25 kG/cm²', correct: true, explain: 'Đúng.' },
      { text: '50 kG/cm²', correct: false, explain: 'Slide Ch8 dùng mốc này cho tháo ván không chịu lực.' },
      { text: '70% R₂₈', correct: false, explain: 'Không đúng.' }
    ]
  },
  {
    id: 'c10-q23', chapter: 10, type: 'mcq', source: 'TCVN 4453 Bảng 17',
    question: 'Vùng A (từ Diễn Châu trở ra Bắc), mùa hè, thời gian bảo dưỡng ẩm cần thiết là:',
    options: [
      { text: '1 ngày đêm', correct: false, explain: 'Vùng C mùa mưa.' },
      { text: '3 ngày đêm', correct: true, explain: 'Đúng; R^th_BD = 50 – 55% R₂₈.' },
      { text: '4 ngày đêm', correct: false, explain: 'Vùng A mùa đông hoặc vùng B mùa khô.' },
      { text: '6 ngày đêm', correct: false, explain: 'Vùng C mùa khô.' }
    ]
  },
  {
    id: 'c10-q24', chapter: 10, type: 'mcq', source: 'Slide Ch10 tr.63 – 64',
    question: 'Rỗ thấu suốt được sửa bằng cách:',
    options: [
      { text: 'Trát vữa xi măng mác cao', correct: false, explain: 'Chỉ cho rỗ mặt.' },
      { text: 'Chống đỡ (nếu cần), tẩy đến BT tốt, ghép ván khuôn bao quanh rồi bơm vữa BT mác cao', correct: true, explain: 'Đúng.' },
      { text: 'Tưới nước 5 – 7 ngày', correct: false, explain: 'Đó là sửa trắng mặt.' },
      { text: 'Bảo dưỡng thêm 1 – 2 tuần', correct: false, explain: 'Đó là sửa nứt nẻ.' }
    ]
  },
  {
    id: 'c10-o1', chapter: 10, type: 'order', source: 'Slide Ch10 tr.2',
    question: 'Sắp xếp các công đoạn của công tác bê tông toàn khối:',
    steps: ['Chuẩn bị vật liệu', 'Xác định cấp phối mẻ trộn', 'Trộn bê tông', 'Vận chuyển ngang và đứng', 'Đổ, san rải và đầm', 'Bảo dưỡng', 'Tháo dỡ ván khuôn'],
    explain: 'Theo slide Ch10 tr.2.'
  },
  {
    id: 'c10-o2', chapter: 10, type: 'order', source: 'Slide Ch10 tr.8',
    question: 'Sắp xếp trình tự trộn BT bằng máy:',
    steps: [
      'Cho máy chạy không tải một vòng (mẻ đầu đổ ít nước làm ướt cối)',
      'Đổ 15 – 20% lượng nước',
      'Đổ xi măng và cốt liệu cùng lúc',
      'Đổ dần liên tục phần nước còn lại, trộn đến khi đều',
      'Trút vữa ra phương tiện vận chuyển'
    ],
    explain: 'Theo slide Ch10 tr.8 và TCVN 6.2.5.'
  },
  {
    id: 'c10-o3', chapter: 10, type: 'order', source: 'TCVN 4453 mục 6.6; Bảng 18',
    question: 'Sắp xếp trình tự xử lý mạch ngừng trước khi đổ lớp BT mới:',
    steps: [
      'Chờ lớp BT dưới đạt 25 daN/cm² mới làm công tác chuẩn bị trên mặt',
      'Làm nhám mặt BT bằng vòi phun nước, bàn chải sắt (sau 4 – 10 giờ)',
      'Vệ sinh sạch, hút khô nước, tưới nước làm ẩm',
      'Đổ BT mới và đầm kỹ để lớp mới bám chặt lớp cũ'
    ],
    explain: 'Theo TCVN 4453 mục 6.6 và ghi chú sau Bảng 18.'
  },
  {
    id: 'c10-e1', chapter: 10, type: 'essay', source: 'Slide Ch10 tr.39 – 46; TCVN 4453 mục 6.6; File giải đề',
    question: 'Mạch ngừng là gì? Thời gian, vị trí và cách xử lý mạch ngừng cho cột, dầm, sàn.',
    answer: '<p>Mạch ngừng: chỗ gián đoạn có chủ đích, lớp BT sau đổ khi lớp trước đã đông cứng; do lý do kỹ thuật, tổ chức (cung cấp không đủ) hoặc thời tiết. Thời gian thích hợp 20 – 24 h. Vị trí: nơi lực cắt, mô men nhỏ, vuông góc phương truyền lực nén, thuận tiện thi công.</p><ul><li>Cột: mặt trên móng; dưới dầm, dưới công xôn đỡ dầm cần trục (cách mặt dưới dầm, bản 2 – 3 cm).</li><li>Dầm: h &lt; 80 cm đổ cùng sàn; h ≥ 80 cm mạch ngừng dưới mặt sàn 2 – 3 cm.</li><li>Sàn phẳng: song song cạnh ngắn. Sàn sườn: song song dầm chính → hai khoảng 1/4 nhịp giữa; song song dầm phụ → 1/3 giữa nhịp.</li></ul><p>Xử lý: chờ BT đạt 25 daN/cm²; làm nhám (sau 4 – 10 h), vệ sinh, tưới nước xi măng, dùng phụ gia kết dính; mạch đứng đặt lưới thép 5 – 10 mm; đầm kỹ lớp mới.</p>'
  },
  {
    id: 'c10-e2', chapter: 10, type: 'essay', source: 'Slide Ch10 tr.47 – 59; File giải đề đề 8',
    question: 'Công trình có cột 300×500, dầm 250×700, sàn dày 120 mm. Chọn phương pháp đầm cho từng cấu kiện, nêu kỹ thuật và cách tính năng suất.',
    answer: '<p>Cột, dầm: <b>đầm dùi</b> (kết cấu dày). Kỹ thuật: vuông góc mặt BT; 15 – 60 s/vị trí; cắm lớp dưới 10 cm (TCVN); bước ≤ 1,5R; l₁ ≤ 0,5R tới ván khuôn; l₂ ≥ 2R tới chỗ đổ tiếp; lớp đổ ≤ 1,25 chiều dài phần công tác (TCVN Bảng 16). Năng suất $N_{lt} = \\pi R^2 h n k$, $n = 3600/(t_1 + t_2)$, $N = K_t N_{lt}$.</p><p>Sàn: <b>đầm bàn</b>. Kỹ thuật: theo thứ tự, không bỏ sót; nhấc lên di chuyển; 30 – 50 s/vị trí; chồng 3 – 5 cm; lớp ≤ 20 cm (thép đơn) / 12 cm (thép kép). Năng suất $N_{lt} = F h n K$, $N = K_t N_{lt}$.</p>'
  },
  {
    id: 'c10-t17', chapter: 10, type: 'calc', code: 'T17', source: 'Slide Ch10 tr.9 – 10; TCVN 4453 Bảng 13',
    title: 'Năng suất máy trộn bê tông',
    params: { V0: 500, V: 375, t1: 15, t2: 90, t3: 10, t4: 15, t5: 10, K1: 0.7, K2: 0.9, S: 6 },
    random: function () {
      var V0 = KT.pick([250, 400, 500, 750, 1000, 1200]);
      return { V0: V0, V: KT.round(0.75 * V0, 0), t1: KT.rand(10, 20, 1), t2: KT.rand(60, 180, 10), t3: KT.rand(5, 15, 1), t4: KT.rand(10, 20, 1), t5: KT.rand(5, 15, 1), K1: KT.pick([0.67, 0.68, 0.7, 0.72]), K2: KT.pick([0.9, 0.92, 0.95]), S: KT.pick([0.5, 3, 6, 8]) };
    },
    solve: function (p) {
      var Tck = p.t1 + p.t2 + p.t3 + p.t4 + p.t5;
      var n = 3600 / Tck;
      var N = p.V * n * p.K1 * p.K2 / 1000;
      var cot = p.V0 < 500 ? 0 : (p.V0 <= 1000 ? 1 : 2);
      var hang = p.S < 1 ? 0 : (p.S <= 5 ? 1 : 2);
      var tmin = [[2, 2.5, 3], [1.5, 2, 2.5], [1, 1.5, 2]][hang][cot];
      var ok = p.t2 >= tmin * 60;
      return {
        statement: '<p>Máy trộn có dung tích hình học V₀ = ' + p.V0 + ' l, thể tích hữu ích V = ' + KT.fmt(p.V, 0) + ' l. Thời gian một chu kỳ: nạp liệu t₁ = ' + p.t1 + ' s, trộn t₂ = ' + p.t2 + ' s, nghiêng thùng t₃ = ' + p.t3 + ' s, trút vữa t₄ = ' + p.t4 + ' s, quay về t₅ = ' + p.t5 + ' s. Hệ số thành phẩm K₁ = ' + KT.fmt(p.K1) + ', hệ số sử dụng thời gian K₂ = ' + KT.fmt(p.K2) + '. BT có độ sụt ' + KT.fmt(p.S) + ' cm. Tính năng suất máy trộn và kiểm tra thời gian trộn theo TCVN 4453 Bảng 13.</p>',
        given: [['V_0', p.V0 + ' l'], ['V', KT.fmt(p.V, 0) + ' l'], ['t_1 \\dots t_5', p.t1 + '; ' + p.t2 + '; ' + p.t3 + '; ' + p.t4 + '; ' + p.t5 + ' s'], ['K_1', KT.fmt(p.K1)], ['K_2', KT.fmt(p.K2)], ['S', KT.fmt(p.S) + ' cm']],
        hints: [
          '$T_{ck} = t_1 + t_2 + t_3 + t_4 + t_5$; $n = 3600/T_{ck}$.',
          '$N = V\\cdot n\\cdot K_1\\cdot K_2/1000$ (m³/h), V tính bằng lít.',
          'Bảng 13: tra theo độ sụt và dung tích máy, so với t₂.'
        ],
        steps: [
          { title: 'Chu kỳ trộn', html: '$T_{ck} = ' + p.t1 + ' + ' + p.t2 + ' + ' + p.t3 + ' + ' + p.t4 + ' + ' + p.t5 + ' = ' + Tck + '$ s' },
          { title: 'Số mẻ trong 1 giờ', html: '$n = 3600/' + Tck + ' = ' + KT.fmtTex(n, 2) + '$ mẻ/h' },
          { title: 'Năng suất', html: '$N = \\frac{' + KT.fmtTex(p.V, 0) + '\\cdot ' + KT.fmtTex(n, 2) + '\\cdot ' + KT.fmtTex(p.K1) + '\\cdot ' + KT.fmtTex(p.K2) + '}{1000} = ' + KT.fmtTex(N, 3) + '$ m³/h' },
          { title: 'Kiểm tra thời gian trộn', html: 'Bảng 13 (sụt ' + KT.fmt(p.S) + ' cm, máy ' + p.V0 + ' l): $t_{min} = ' + KT.fmtTex(tmin) + '$ phút $= ' + (tmin * 60) + '$ s; $t_2 = ' + p.t2 + '$ s ' + (ok ? '≥ ⇒ đạt' : '&lt; ⇒ <b>chưa đạt</b>, phải tăng thời gian trộn') }
        ],
        answers: [
          { key: 'Tck', label: 'Chu kỳ trộn T_ck', unit: 's', value: Tck, digits: 0 },
          { key: 'n', label: 'Số mẻ trộn trong 1 giờ', unit: 'mẻ/h', value: n, digits: 2 },
          { key: 'N', label: 'Năng suất máy trộn', unit: 'm³/h', value: N, digits: 3 }
        ],
        note: 'Slide không cho trị số K₁, K₂ và tỉ số V/V₀; đề lấy theo file giải đề (V = 0,75V₀; K₁ = 0,67 – 0,72; K₂ = 0,9 – 0,95).'
      };
    }
  },
  {
    id: 'c10-t18', chapter: 10, type: 'calc', code: 'T18', source: 'Slide Ch10 tr.22 – 25',
    title: 'Cần trục tháp: vị trí đường ray, sức nâng và năng suất',
    params: { A: 4.5, H: 2.5, phi: 45, b3: 1.0, Vt: 1.0, qt: 0.4, qtb: 0.1, Tck: 360, Ktg: 0.75, G: 80 },
    random: function () {
      var Vt = KT.pick([0.5, 0.6, 0.8, 1.0]);
      return { A: KT.pick([4.5, 5, 6]), H: KT.rand(1.5, 4, 0.1), phi: KT.pick([30, 35, 40, 45, 60]), b3: KT.rand(0.8, 1.5, 0.1), Vt: Vt, qt: KT.rand(0.2, 0.5, 0.05), qtb: KT.rand(0.05, 0.2, 0.05), Tck: KT.rand(240, 480, 30), Ktg: KT.pick([0.7, 0.75, 0.8]), G: KT.rand(40, 150, 5) };
    },
    solve: function (p) {
      var bmin = p.A / 2 + p.H / Math.tan(p.phi * Math.PI / 180) + p.b3;
      var qck = 2.5 * p.Vt + p.qt;
      var Q = qck + p.qtb;
      var n = 3600 / p.Tck;
      var N = Q * n * p.Ktg * 0.7;
      var Nca = N * 8;
      var ok = Nca >= p.G;
      return {
        statement: '<p>Cần trục tháp chạy trên ray đặt cạnh hố móng sâu H = ' + KT.fmt(p.H) + ' m, góc mái trượt của đất φ = ' + p.phi + '°, khoảng cách hai ray A = ' + KT.fmt(p.A) + ' m, khoảng an toàn b₃ = ' + KT.fmt(p.b3) + ' m. Cần trục đổ BT bằng thùng chuyên dụng dung tích ' + KT.fmt(p.Vt) + ' m³ (BT 2,5 T/m³, vỏ thùng ' + KT.fmt(p.qt) + ' T), thiết bị treo buộc ' + KT.fmt(p.qtb) + ' T. Chu kỳ một lần nâng T_ck = ' + p.Tck + ' s, K_tg = ' + KT.fmt(p.Ktg) + ', K_tt = 0,7 (thùng chuyên dụng). Một ca 8 giờ cần nâng G = ' + p.G + ' T. Tính khoảng cách b nhỏ nhất, sức nâng yêu cầu Q và năng suất cần trục (lấy q = Q).</p>',
        given: [['A', KT.fmt(p.A) + ' m'], ['H', KT.fmt(p.H) + ' m'], ['\\varphi', p.phi + '°'], ['b_3', KT.fmt(p.b3) + ' m'], ['V_{\\text{thùng}}', KT.fmt(p.Vt) + ' m³'], ['q_{tb}', KT.fmt(p.qtb) + ' T'], ['T_{ck}', p.Tck + ' s'], ['K_{tg}', KT.fmt(p.Ktg)], ['G', p.G + ' T/ca']],
        hints: [
          'Đường ray ngoài mái trượt: $b \\ge A/2 + H\\cot\\varphi + b_3$.',
          '$Q = q_{ck} + q_{tb}$; $q_{ck}$ = BT trong thùng + vỏ thùng.',
          '$N = q\\cdot n\\cdot K_{tg}\\cdot K_{tt}$ (T/h), $n = 3600/T_{ck}$; so với G trong ca.'
        ],
        steps: [
          { title: 'Vị trí đường ray', html: '$b \\ge \\frac{' + KT.fmtTex(p.A) + '}{2} + ' + KT.fmtTex(p.H) + '\\cot ' + p.phi + '^\\circ + ' + KT.fmtTex(p.b3) + ' = ' + KT.fmtTex(bmin, 2) + '$ m' },
          { title: 'Sức nâng yêu cầu', html: '$q_{ck} = 2{,}5\\cdot ' + KT.fmtTex(p.Vt) + ' + ' + KT.fmtTex(p.qt) + ' = ' + KT.fmtTex(qck, 2) + '$ T; $Q = ' + KT.fmtTex(qck, 2) + ' + ' + KT.fmtTex(p.qtb) + ' = ' + KT.fmtTex(Q, 2) + '$ T' },
          { title: 'Số lần nâng', html: '$n = 3600/' + p.Tck + ' = ' + KT.fmtTex(n, 2) + '$ lần/h' },
          { title: 'Năng suất', html: '$N = ' + KT.fmtTex(Q, 2) + '\\cdot ' + KT.fmtTex(n, 2) + '\\cdot ' + KT.fmtTex(p.Ktg) + '\\cdot 0{,}7 = ' + KT.fmtTex(N, 2) + '$ T/h; một ca: $' + KT.fmtTex(Nca, 1) + '$ T ' + (ok ? '≥ G ⇒ đủ' : '&lt; G ⇒ <b>không đủ</b>, chọn thêm vận thăng') }
        ],
        answers: [
          { key: 'b', label: 'Khoảng cách b nhỏ nhất', unit: 'm', value: bmin, digits: 2 },
          { key: 'Q', label: 'Sức nâng yêu cầu Q', unit: 'T', value: Q, digits: 2 },
          { key: 'N', label: 'Năng suất cần trục', unit: 'T/h', value: N, digits: 2 }
        ],
        note: 'Slide không định nghĩa H_L, h₁, h₂, h₃ và b₁ trong công thức chiều cao, tầm với nên bài không tính các đại lượng này. Khối lượng riêng BT 2,5 T/m³ lấy theo TCVN 4453 Phụ lục A.'
      };
    }
  },
  {
    id: 'c10-t19', chapter: 10, type: 'calc', code: 'T19', source: 'Slide Ch10 tr.37 – 38',
    title: 'Diện tích đổ bê tông liên tục và chọn sơ đồ đổ',
    params: { Q: 20, K: 0.85, t0: 2.0, t1: 0.5, hd: 0.4, kh: 0.75, a: 12, b: 10, Hk: 1.5 },
    random: function () {
      return { Q: KT.rand(10, 40, 1), K: KT.pick([0.8, 0.85, 0.9]), t0: KT.rand(1.5, 3, 0.1), t1: KT.rand(0.2, 0.8, 0.1), hd: KT.pick([0.3, 0.35, 0.4]), kh: KT.pick([0.75, 0.8]), a: KT.rand(6, 30, 1), b: KT.rand(5, 20, 1), Hk: KT.pick([0.8, 1.2, 1.5, 2.5, 3]) };
    },
    solve: function (p) {
      var h = p.kh * p.hd;
      var F = p.Q * (p.t0 - p.t1) * p.K / h;
      var F0 = p.a * p.b;
      var sodo = F0 <= F ? 'xếp chồng (F₀ ≤ F)' : (p.Hk >= 1.5 ? 'bậc thang (F₀ > F, chiều cao lớn)' : 'lớp xiên (F₀ > F, chiều cao nhỏ)');
      return {
        statement: '<p>Đổ BT khối móng kích thước mặt bằng ' + p.a + ' × ' + p.b + ' m, cao ' + KT.fmt(p.Hk) + ' m. Năng suất đổ Q = ' + p.Q + ' m³/h, K = ' + KT.fmt(p.K) + '. Thời gian bắt đầu đông kết t₀ = ' + KT.fmt(p.t0) + ' h, thời gian vận chuyển t₁ = ' + KT.fmt(p.t1) + ' h. Đầm dùi chiều dài phần công tác h_đầm = ' + KT.fmt(p.hd) + ' m, lớp đổ h = ' + KT.fmt(p.kh) + ' h_đầm. Tính diện tích cho phép đổ liên tục F và chọn sơ đồ đổ.</p>',
        given: [['Q', p.Q + ' m³/h'], ['K', KT.fmt(p.K)], ['t_0', KT.fmt(p.t0) + ' h'], ['t_1', KT.fmt(p.t1) + ' h'], ['h_{\\text{đầm}}', KT.fmt(p.hd) + ' m'], ['a \\times b \\times H', p.a + ' × ' + p.b + ' × ' + KT.fmt(p.Hk) + ' m']],
        hints: [
          '$h = (0{,}75 – 0{,}8)\\,h_{\\text{đầm}}$.',
          '$F \\le Q(t_0 - t_1)K/h$.',
          'F₀ < F: xếp chồng; F₀ > F: bậc thang (chiều cao lớn) hoặc lớp xiên (chiều cao nhỏ).'
        ],
        steps: [
          { title: 'Chiều dày lớp', html: '$h = ' + KT.fmtTex(p.kh) + '\\cdot ' + KT.fmtTex(p.hd) + ' = ' + KT.fmtTex(h, 3) + '$ m' },
          { title: 'Diện tích cho phép', html: '$F \\le \\frac{' + p.Q + '(' + KT.fmtTex(p.t0) + ' - ' + KT.fmtTex(p.t1) + ')\\cdot ' + KT.fmtTex(p.K) + '}{' + KT.fmtTex(h, 3) + '} = ' + KT.fmtTex(F, 1) + '$ m²' },
          { title: 'So sánh và chọn sơ đồ', html: '$F_0 = ' + p.a + '\\cdot ' + p.b + ' = ' + F0 + '$ m² ⇒ sơ đồ ' + sodo + '.' }
        ],
        answers: [
          { key: 'h', label: 'Chiều dày lớp đổ h', unit: 'm', value: h, digits: 3 },
          { key: 'F', label: 'Diện tích đổ liên tục cho phép F', unit: 'm²', value: F, digits: 1 }
        ],
        note: 'Slide ghi Q là “m³/đợt”; bài dùng Q (m³/h) cho thống nhất với t₀, t₁ tính bằng giờ. Ranh giới “chiều cao lớn/nhỏ” slide không cho số; bài tạm lấy 1,5 m để gợi ý.'
      };
    }
  },
  {
    id: 'c10-t20', chapter: 10, type: 'calc', code: 'T20', source: 'Slide Ch10 tr.54, 57',
    title: 'Năng suất đầm dùi và đầm bàn',
    params: { R: 0.35, h: 0.3, t1: 30, t2: 6, k: 0.75, Kt: 0.8, F: 0.5, hb: 0.12, tb1: 40, tb2: 10, K: 0.85, Z: 8, V: 60 },
    random: function () {
      return { R: KT.pick([0.3, 0.35, 0.4, 0.5]), h: KT.pick([0.25, 0.3, 0.35, 0.4]), t1: KT.rand(15, 60, 5), t2: KT.rand(5, 8, 1), k: KT.pick([0.7, 0.75, 0.8]), Kt: KT.pick([0.6, 0.7, 0.75, 0.8, 0.85]), F: KT.pick([0.4, 0.5, 0.6]), hb: KT.pick([0.1, 0.12, 0.15, 0.2]), tb1: KT.rand(30, 50, 5), tb2: KT.rand(5, 15, 1), K: KT.pick([0.8, 0.85, 0.9]), Z: 8, V: KT.rand(30, 150, 5) };
    },
    solve: function (p) {
      var n1 = 3600 / (p.t1 + p.t2);
      var Nd = Math.PI * p.R * p.R * p.h * n1 * p.k;
      var Ndca = p.Kt * Nd * p.Z;
      var soDam = Math.ceil(p.V / Ndca);
      var n2 = 3600 / (p.tb1 + p.tb2);
      var Nb = p.F * p.hb * n2 * p.K;
      var Nbca = p.Kt * Nb * p.Z;
      return {
        statement: '<p>(a) Đầm dùi bán kính tác dụng R = ' + KT.fmt(p.R) + ' m, lớp BT dày h = ' + KT.fmt(p.h) + ' m, đầm mỗi vị trí t₁ = ' + p.t1 + ' s, dịch chuyển t₂ = ' + p.t2 + ' s, k = ' + KT.fmt(p.k) + '. (b) Đầm bàn mặt đầm F = ' + KT.fmt(p.F) + ' m², lớp sàn h = ' + KT.fmt(p.hb) + ' m, t₁ = ' + p.tb1 + ' s, t₂ = ' + p.tb2 + ' s, K = ' + KT.fmt(p.K) + '. Hệ số sử dụng thời gian K_t = ' + KT.fmt(p.Kt) + ', một ca Z = 8 giờ. Tính năng suất lý thuyết và năng suất thực theo ca của mỗi đầm, và số đầm dùi cần cho V = ' + p.V + ' m³ BT dầm cột trong một ca.</p>',
        given: [['R', KT.fmt(p.R) + ' m'], ['h', KT.fmt(p.h) + ' m'], ['t_1; t_2', p.t1 + '; ' + p.t2 + ' s'], ['k', KT.fmt(p.k)], ['F', KT.fmt(p.F) + ' m²'], ['h_{b}', KT.fmt(p.hb) + ' m'], ['K', KT.fmt(p.K)], ['K_t', KT.fmt(p.Kt)], ['Z', '8 h']],
        hints: [
          'Đầm dùi: $N_{lt} = \\pi R^2 h n k$, $n = 3600/(t_1 + t_2)$.',
          'Đầm bàn: $N_{lt} = F h n K$.',
          'Năng suất thực $N = K_t N_{lt}$; nhân Z giờ để ra m³/ca.'
        ],
        steps: [
          { title: 'Đầm dùi – số lần đầm', html: '$n = 3600/(' + p.t1 + ' + ' + p.t2 + ') = ' + KT.fmtTex(n1, 2) + '$ lần/h' },
          { title: 'Đầm dùi – năng suất', html: '$N_{lt} = \\pi\\cdot ' + KT.fmtTex(p.R) + '^2\\cdot ' + KT.fmtTex(p.h) + '\\cdot ' + KT.fmtTex(n1, 2) + '\\cdot ' + KT.fmtTex(p.k) + ' = ' + KT.fmtTex(Nd, 2) + '$ m³/h; $N = ' + KT.fmtTex(p.Kt) + '\\cdot ' + KT.fmtTex(Nd, 2) + '\\cdot 8 = ' + KT.fmtTex(Ndca, 1) + '$ m³/ca' },
          { title: 'Số đầm dùi', html: '$' + p.V + '/' + KT.fmtTex(Ndca, 1) + ' = ' + KT.fmtTex(p.V / Ndca, 2) + '$ ⇒ cần ' + soDam + ' đầm dùi' },
          { title: 'Đầm bàn', html: '$n = 3600/(' + p.tb1 + ' + ' + p.tb2 + ') = ' + KT.fmtTex(n2, 2) + '$; $N_{lt} = ' + KT.fmtTex(p.F) + '\\cdot ' + KT.fmtTex(p.hb) + '\\cdot ' + KT.fmtTex(n2, 2) + '\\cdot ' + KT.fmtTex(p.K) + ' = ' + KT.fmtTex(Nb, 2) + '$ m³/h; $N = ' + KT.fmtTex(Nbca, 1) + '$ m³/ca' }
        ],
        answers: [
          { key: 'Nd', label: 'Năng suất lý thuyết đầm dùi', unit: 'm³/h', value: Nd, digits: 2 },
          { key: 'Ndca', label: 'Năng suất thực đầm dùi', unit: 'm³/ca', value: Ndca, digits: 1 },
          { key: 'Nb', label: 'Năng suất lý thuyết đầm bàn', unit: 'm³/h', value: Nb, digits: 2 },
          { key: 'Nbca', label: 'Năng suất thực đầm bàn', unit: 'm³/ca', value: Nbca, digits: 1 }
        ],
        note: 'Slide ghi N (m³/ca) nhưng n tính theo giờ, nên bài nhân Z = 8 giờ/ca. File giải đề dùng 2r₀² thay cho πR²; web theo slide.'
      };
    }
  },
  {
    id: 'c10-t21', chapter: 10, type: 'calc', code: 'T21', source: 'File giải đề đề 3/15 (dạng bài); hình học',
    title: 'Khối lượng bê tông dầm sàn một tầng',
    params: { nx: 17, a: 3.5, ny: 3, l: 7, hs: 0.12, bd: 0.22, hd: 0.7, bp: 0.22, hp: 0.4 },
    random: function () {
      return { nx: KT.rand(6, 18, 1), a: KT.pick([3.3, 3.5, 3.6, 3.9, 4.2]), ny: KT.pick([2, 3, 4]), l: KT.pick([6, 6.6, 7, 7.2, 7.5]), hs: KT.pick([0.1, 0.12, 0.15]), bd: KT.pick([0.22, 0.25, 0.3]), hd: KT.pick([0.6, 0.65, 0.7, 0.75]), bp: KT.pick([0.2, 0.22]), hp: KT.pick([0.35, 0.4, 0.45]) };
    },
    solve: function (p) {
      var L = p.nx * p.a, B = p.ny * p.l;
      var Vs = L * B * p.hs;
      var Vd = (p.nx + 1) * B * p.bd * (p.hd - p.hs);
      var Vp = (p.ny + 1) * L * p.bp * (p.hp - p.hs);
      var V = Vs + Vd + Vp;
      return {
        statement: '<p>Một tầng nhà khung BTCT toàn khối có ' + p.nx + ' bước cột a = ' + KT.fmt(p.a) + ' m theo phương dọc và ' + p.ny + ' nhịp l = ' + KT.fmt(p.l) + ' m theo phương ngang. Sàn dày h_s = ' + KT.fmt(p.hs) + ' m phủ toàn mặt bằng. Dầm chính b × h = ' + KT.fmt(p.bd) + ' × ' + KT.fmt(p.hd) + ' m đặt theo phương ngang ở mỗi trục; dầm dọc b × h = ' + KT.fmt(p.bp) + ' × ' + KT.fmt(p.hp) + ' m đặt theo phương dọc ở mỗi trục. Tính sơ bộ khối lượng BT dầm sàn (phần dầm tính từ mặt dưới sàn, bỏ qua giao nhau giữa các dầm).</p>',
        given: [['n_x \\times a', p.nx + ' × ' + KT.fmt(p.a) + ' m'], ['n_y \\times l', p.ny + ' × ' + KT.fmt(p.l) + ' m'], ['h_{s}', KT.fmt(p.hs) + ' m'], ['b_d \\times h_d', KT.fmt(p.bd) + ' × ' + KT.fmt(p.hd) + ' m'], ['b_p \\times h_p', KT.fmt(p.bp) + ' × ' + KT.fmt(p.hp) + ' m']],
        hints: [
          'Kích thước mặt bằng: $L = n_x a$, $B = n_y l$; sàn $V_s = L B h_s$.',
          'Dầm chính: $(n_x + 1)$ dầm dài B, tiết diện phần dưới sàn $b_d(h_d - h_s)$.',
          'Dầm dọc: $(n_y + 1)$ dầm dài L, tiết diện $b_p(h_p - h_s)$.'
        ],
        steps: [
          { title: 'Mặt bằng', html: '$L = ' + p.nx + '\\cdot ' + KT.fmtTex(p.a) + ' = ' + KT.fmtTex(L, 2) + '$ m; $B = ' + p.ny + '\\cdot ' + KT.fmtTex(p.l) + ' = ' + KT.fmtTex(B, 2) + '$ m' },
          { title: 'Sàn', html: '$V_s = ' + KT.fmtTex(L, 2) + '\\cdot ' + KT.fmtTex(B, 2) + '\\cdot ' + KT.fmtTex(p.hs) + ' = ' + KT.fmtTex(Vs, 2) + '$ m³' },
          { title: 'Dầm chính', html: '$V_d = ' + (p.nx + 1) + '\\cdot ' + KT.fmtTex(B, 2) + '\\cdot ' + KT.fmtTex(p.bd) + '\\cdot(' + KT.fmtTex(p.hd) + ' - ' + KT.fmtTex(p.hs) + ') = ' + KT.fmtTex(Vd, 2) + '$ m³' },
          { title: 'Dầm dọc', html: '$V_p = ' + (p.ny + 1) + '\\cdot ' + KT.fmtTex(L, 2) + '\\cdot ' + KT.fmtTex(p.bp) + '\\cdot(' + KT.fmtTex(p.hp) + ' - ' + KT.fmtTex(p.hs) + ') = ' + KT.fmtTex(Vp, 2) + '$ m³' },
          { title: 'Tổng', html: '$V = ' + KT.fmtTex(Vs, 2) + ' + ' + KT.fmtTex(Vd, 2) + ' + ' + KT.fmtTex(Vp, 2) + ' = ' + KT.fmtTex(V, 2) + '$ m³' }
        ],
        answers: [
          { key: 'Vs', label: 'Khối lượng BT sàn', unit: 'm³', value: Vs, digits: 2 },
          { key: 'Vd', label: 'Khối lượng BT dầm chính', unit: 'm³', value: Vd, digits: 2 },
          { key: 'V', label: 'Tổng khối lượng dầm sàn', unit: 'm³', value: V, digits: 2 }
        ],
        note: 'Bài tính thuần hình học, dùng để chọn thiết bị trộn, vận chuyển, đổ (T17 – T20). File giải đề tính dầm theo toàn chiều cao h (không trừ phần sàn) nên kết quả lớn hơn một chút.'
      };
    }
  }
];
