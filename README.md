# H4TF PM 2026 · Shopee Order Conversion

> Graduation Project: helping young shoppers turn intent into real orders.

Product Discovery for H1 2027 focused on one funnel problem for young shoppers on Shopee: Product page to Order placed.

## Folder map

| Folder | What goes there |
|---|---|
| `data/raw/` | Case dataset (simulated), untouched source files |
| `data/processed/` | Cleaned and derived tables |
| `analysis/notebooks/` | Analysis notebooks and scripts |
| `analysis/reports/` | HTML and PDF exports of the notebooks |
| `analysis/charts/` | Exported charts used in the deck |
| `research/` | User research, competitor scans, references |
| `docs/` | Clickable prototype (deployed on Vercel from `main`) |
| `notes/` | Problem statement, RICE, metrics, roadmap, meeting notes |
| `deliverables/` | Final PDF deck, executive summary and submission files |

## Data

`data/raw/Shopee_Case_Dataset.xlsx` is the case dataset provided with the brief. It is simulated, not real Shopee data.

## Vấn đề và insight chính từ dataset

Trong cả phễu mua hàng, bước Giỏ hàng → Thanh toán của nhóm 18–24 tuổi là chỗ yếu nhất và là bước duy nhất đang xấu đi. Giai đoạn tháng 9 đến tháng 11/2026, chỉ 40,2% giỏ hàng của nhóm này đi tiếp sang thanh toán, trong khi nhóm 25–29 đạt 48,8%. Sau 12 tháng, tỷ lệ này đã giảm từ 45,1% xuống 39,6%, còn các nhóm tuổi khác gần như đứng yên.

Nguyên nhân chính là phí ship trên những giỏ hàng nhỏ. Giỏ hàng của nhóm 18–24 có giá trị trung vị khoảng ₫104.000, thấp hơn nhiều so với mốc freeship ₫200.000, nên 78% giỏ của họ phải trả phí ship. Giỏ phải trả phí ship chỉ có 32,5% đi tiếp sang thanh toán, còn giỏ được freeship đạt 61,9% (OR 0,44). Khi đã tính đến việc có trả phí ship hay không, tuổi tác không còn tạo khác biệt. Ngay quanh mốc freeship, giỏ ₫170.000–199.000 chỉ có 40,0% thanh toán, còn giỏ ₫200.000–230.000 lên tới 66,5% (p = 3,6e-8). Số ngày giao hàng gần như không ảnh hưởng (OR 0,94), voucher và phương thức thanh toán cũng không phải nguyên nhân. Khảo sát người mua trẻ cho kết quả tương tự: phí ship quá cao là lý do bỏ giỏ phổ biến nhất (48,5% người từng bỏ giỏ chọn), và 40,2% trong số đó đã mua món đó ở sàn khác.

Nếu thu hẹp được một nửa khoảng cách với nhóm 25–29 (lên 44,5%), Shopee có thêm khoảng 10.000 đơn mỗi tháng (+11%). Lưu ý: dataset là dữ liệu mô phỏng đi kèm đề bài, không phải dữ liệu thật của Shopee.

Chi tiết: [analysis/README.md](analysis/README.md) · [báo cáo phân tích đầy đủ (VN)](analysis/reports/SAIGONESE_DataAnalysis.pdf) · [baseline, chỉ số và kế hoạch đo lường (VN)](analysis/reports/SAIGONESE_MetricsPlan.pdf) · [báo cáo ngắn (EN)](analysis/reports/Shopee_Shipping_Hypothesis_EN.pdf) · [executive summary](deliverables/exec-summary/Shopee_ExecSummary_VN.pdf)

## Giải pháp: Shipping Together

Prototype chạy trực tiếp tại [saigonese-solution-prototyp.vercel.app](https://saigonese-solution-prototyp.vercel.app), mã nguồn nằm trong thư mục `docs/`.

**Từ trang sản phẩm đến giỏ hàng.** Ở trang sản phẩm, người mua thấy món đó gửi từ kho nào và phí ship dự kiến. Lướt xuống có mục gợi ý các sản phẩm cùng ngành hàng, cùng kho. Khi bấm thêm vào giỏ, app nhắc những món cùng kho mà người mua đã có sẵn trong giỏ. Trong giỏ hàng, các món cùng kho được gom thành nhóm Shipping Together, kèm thanh tiến độ tới mốc ₫200.000. Tổng tiền càng cao thì phí ship càng giảm: dưới ₫100.000 giảm 35%, từ ₫100.000 đến ₫149.000 giảm 50%, từ ₫150.000 đến ₫199.000 giảm 75% phí ship dự kiến, từ ₫200.000 trở lên thì freeship.

**Ở trang Thanh toán.** Người mua chọn một trong ba cách trả tiền: COD, ví ShopeePay hoặc ngân hàng. Nếu trả trước, tiền bị trừ ngay lúc đặt như đơn bình thường. Khi chuyến gom lên mức giảm cao hơn, phần phí ship đã trả dư được hoàn ngay vào ShopeePay. Nếu chọn COD, shipper thu phí ship cuối cùng lúc giao nên không cần hoàn. Khi người mua định rời trang mà phí ship chiếm từ 15% giá trị đơn trở lên, Shopee hiện popup tặng voucher để phí ship chỉ còn tối đa 15% giá trị đơn. Popup này hiện tối đa một lần mỗi 24 giờ.

**Sau khi đặt hàng.** Đơn đặt thêm từ cùng kho trong vòng 24 giờ sẽ vào chung chuyến, nên đơn gom ghi thời gian nhận là 3 đến 4 ngày. Tab Thông báo báo cho người mua khi gom đơn thành công, khi có đơn mới vào chung chuyến, và khi chuyến gom đã đóng để giao.

**Trang demo.** Bảng bên trái giới thiệu giải pháp và người dùng trong demo là Linh, có 6 bước chính bấm được, cùng demo tự chạy 2 trường hợp. Demo này tạm dừng, tự thao tác hay làm lại từ đầu đều được. Bảng bên phải so sánh phí ship khi có và không có gom đơn, giải thích cách tính phí, và có 4 tình huống tự chạy: đặt đơn thứ hai hôm sau, mua món ở kho khác, rời trang Thanh toán, và hoàn phí khi trả trước. Trang mở mặc định bằng tiếng Việt, có nút chuyển sang tiếng Anh. Ai push lên nhánh `main` thì web tự cập nhật.
