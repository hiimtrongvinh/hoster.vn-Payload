import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { ChevronRight } from 'lucide-react'

import { SITE_INFO } from '@/data/siteStructure'

export const metadata: Metadata = {
  title: 'Chính sách sử dụng (Quy định chung) | Hoster.vn',
  description:
    'Chính sách và quy định chung về điều khoản thỏa thuận sử dụng dịch vụ của Công ty Cổ phần Công nghệ và Truyền thông Duyên Hải – Hoster Việt Nam.',
}

type Section = {
  title: string
  paragraphs: string[]
  bullets?: string[]
  afterBullets?: string[]
}

const SECTIONS: Section[] = [
  {
    title: '1. Chấp nhận các điều khoản thỏa thuận',
    paragraphs: [
      'Chào mừng bạn đến với Công ty Cổ phần Công nghệ và Truyền thông Duyên Hải – Hoster Việt Nam. Chúng tôi cung cấp dịch vụ (được nêu trên website https://hoster.vn) cho bạn, tùy thuộc vào các Điều Khoản Thỏa Thuận về Sử Dụng Dịch Vụ sau đây (sau đây được gọi tắt là “HTP”). Tại từng thời điểm, chúng tôi có thể cập nhật HTP theo quyết định của mình mà không cần thông báo cho bạn. Bạn đồng ý rằng nếu bạn tiếp tục sử dụng dịch vụ sau khi HTP được cập nhật, việc đó có nghĩa là bạn đã chấp nhận và đồng ý tuân theo bản HTP đã được cập nhật. Bạn có thể xem bản HTP mới nhất vào bất cứ thời điểm nào tại https://hoster.vn.',
    ],
  },
  {
    title: '2. Đăng ký dịch vụ',
    paragraphs: [
      'Khi xem xét việc bạn sử dụng dịch vụ, bạn cam kết rằng mình có tư cách pháp nhân theo luật định để xác lập một hợp đồng có tính ràng buộc và không phải là người bị hạn chế nhận các dịch vụ theo pháp luật hoặc bởi việc thực thi các phán quyết khác; bạn cũng đồng ý chịu trách nhiệm trước pháp luật về mục đích sử dụng và tính chính xác của các thông tin do mình cung cấp, đảm bảo việc đăng ký, sử dụng dịch vụ đúng pháp luật, không xâm phạm đến quyền lợi hợp pháp của các tổ chức, cá nhân khác.',
      'Bạn quản lý, duy trì quyền sử dụng tên miền và các dịch vụ khác của mình, tự chịu trách nhiệm trong trường hợp vi phạm các quy định về sử dụng tên miền và các dịch vụ khác của mình hoặc do quản lý lỏng lẻo gây ra.',
      'Bạn chịu trách nhiệm quản lý và theo dõi thông tin về tình trạng hoạt động, thời hạn hiệu lực của tên miền và các dịch vụ khác đã đăng ký. Trong trường hợp tên miền và các dịch vụ khác hết hạn hợp đồng mà chưa/không trả phí duy trì thì dịch vụ sẽ bị tự động tạm ngừng và/hoặc bị thu hồi theo quy định của pháp luật. Thời gian nộp phí duy trì tối thiểu được quy định tại Điều 4.',
      'Bạn đồng ý tuân thủ các quy định và chính sách có liên quan của ICANN, kể cả Quy trình giải quyết tranh chấp thống nhất của ICANN khi bạn đăng ký tên miền quốc tế. Chúng tôi không chịu bất kỳ trách nhiệm nào liên quan. Bạn đồng ý gửi và giữ thông tin đăng ký của bạn, kể cả thông tin liên hệ cho việc đăng ký và các liên lạc khác, luôn được hoàn chỉnh và chính xác.',
      'Bạn đồng ý tuân thủ các quy định và chính sách có liên quan của VNNIC, kể cả Quy trình giải quyết tranh chấp thống nhất của VNNIC khi bạn đăng ký tên miền quốc gia .VN quy định tại Quyết định 73/QĐ-VNNIC của Trung tâm Internet Việt Nam ban hành ngày 17/03/2010. Chúng tôi không chịu bất kỳ trách nhiệm nào liên quan. Bạn đồng ý gửi và giữ thông tin đăng ký của bạn, kể cả thông tin liên hệ cho việc đăng ký và các liên lạc khác, luôn được hoàn chỉnh và chính xác theo Thông tư 09/2008/TT-BTTTT ngày 24/12/2009 của Bộ Thông tin và Truyền thông hướng dẫn về quản lý và sử dụng tài nguyên Internet.',
      'Khi thay đổi tên gọi của các cơ quan, tổ chức hoặc các thông tin dùng để liên hệ như địa chỉ liên hệ, điện thoại, fax, hộp thư điện tử, giấy tờ tùy thân (CMND/CCCD) thì cơ quan, tổ chức, cá nhân phải thông báo bằng văn bản ngay cho Hoster Việt Nam biết để đảm bảo thông tin chính xác. Chúng tôi không thể và sẽ không chịu trách nhiệm pháp lý và bồi thường đối với bất kỳ tổn thất hoặc thiệt hại nào phát sinh do bạn không tuân thủ quy định tại Mục 2 này.',
      'Bạn hiểu và đồng ý rằng tên miền là tài nguyên đặc biệt được cấp phát cho chủ thể nào đăng ký trước; vì vậy Hoster Việt Nam chỉ cung cấp dịch vụ đăng ký tên miền cho bạn trong phạm vi những tên miền chưa có chủ thể khác đăng ký trong thời gian hoàn thành việc đăng ký tên miền và dưới sự chấp thuận cấp phát của cơ quan quản lý tên miền. Trong trường hợp tên miền không đăng ký được chúng tôi sẽ hoàn lại 100% phí đăng ký tên miền cho bạn.',
      'Bạn cam kết hoàn tất hồ sơ gửi về cho chúng tôi (đối với cá nhân: 01 hợp đồng, 01 bản sao CMND/CCCD không cần công chứng; đối với tổ chức: 01 hợp đồng có đóng dấu của tổ chức) trong thời gian 15 ngày kể từ ngày dịch vụ đã được đăng ký thành công. Trong trường hợp chậm bổ sung hồ sơ, dịch vụ sẽ bị khóa mà không hoàn lại phí. Hoster Việt Nam không thể và sẽ không chịu trách nhiệm pháp lý và bồi thường đối với bất kỳ tổn thất hoặc thiệt hại nào phát sinh do bạn không tuân thủ quy định này.',
      'Bạn thừa nhận và đồng ý rằng dịch vụ này không được hoàn lại phí khi đã đăng ký, đã gia hạn hoặc bạn chấm dứt việc sử dụng dịch vụ.',
      'Bạn phải chịu trách nhiệm thông báo việc sử dụng tên miền không phải là tên miền quốc gia .VN trên website của Bộ Thông tin và Truyền thông (thongbaotenmien.vn) theo Điều 23 Luật Công nghệ thông tin.',
      'Bạn hiểu và đồng ý tuân thủ các quy định hiện hành của Bộ Thông tin và Truyền thông cũng như các quy định hiện hành của luật pháp Việt Nam.',
      'Bạn đồng ý tuân thủ các quy định hướng dẫn thanh toán của chúng tôi tại trang Hướng dẫn thanh toán. Trong trường hợp bạn chưa thanh toán hoặc tiền chưa vào tài khoản của chúng tôi (trường hợp chuyển khoản), nếu tên miền bạn muốn đăng ký đã có chủ thể khác đăng ký được (theo nguyên tắc ai đăng ký trước thì được) thì chúng tôi sẽ không chịu trách nhiệm về việc không đăng ký được cho bạn. Hoster Việt Nam không thể và sẽ không chịu trách nhiệm pháp lý và bồi thường đối với bất kỳ tổn thất hoặc thiệt hại nào phát sinh do bạn không tuân thủ quy định thanh toán này.',
    ],
  },
  {
    title: '3. Quản lý dịch vụ',
    paragraphs: [
      'Bạn hoặc nhân viên quản lý dịch vụ do bạn chỉ định chủ động kiểm tra dịch vụ. Khi phát hiện sai các trường hợp sau:',
    ],
    bullets: [
      'Chủ thể và thông tin liên hệ không đúng theo hợp đồng.',
      'Thông số dịch vụ không đúng theo hợp đồng.',
      'Tên miền đăng ký không đầy đủ, không chính xác theo hợp đồng.',
      'Thời gian duy trì dịch vụ không đúng với hợp đồng (lưu ý kiểm tra Whois tên miền).',
      'Đã thanh toán và cung cấp thông tin đăng ký đầy đủ nhưng không nhận được thư xác nhận dịch vụ đã đăng ký thành công.',
    ],
    afterBullets: [
      `Khi phát hiện một trong các trường hợp trên, bạn hoặc nhân viên quản lý dịch vụ do bạn chỉ định có thể trao đổi trực tiếp với nhân viên kinh doanh hoặc phản hồi cho chúng tôi trong vòng 24 giờ theo đường dây nóng ${SITE_INFO.hotline} hoặc gửi về ${SITE_INFO.email}. Hoster Việt Nam không thể và sẽ không chịu trách nhiệm pháp lý và bồi thường đối với bất kỳ tổn thất hoặc thiệt hại nào phát sinh do bạn không tuân thủ quy định này.`,
    ],
  },
  {
    title: '4. Gia hạn dịch vụ',
    paragraphs: [
      'Bạn hoặc nhân viên quản lý dịch vụ do bạn chỉ định phải chủ động theo dõi thông tin về tình trạng hoạt động, thời hạn hiệu lực của các tên miền và các dịch vụ đã đăng ký, phải chủ động phối hợp hoàn thành thủ tục ký hợp đồng gia hạn dịch vụ theo quy định sau:',
    ],
    bullets: [
      'Dịch vụ tên miền .VN và tên miền quốc tế: trước 10 ngày kể từ ngày hết hạn.',
      'Dịch vụ lưu trữ trên máy chủ (hosting, email, VPS, thuê chỗ đặt máy chủ, thuê máy chủ, thuê máy chủ email): trước 07 ngày kể từ ngày hết hạn.',
      'Dịch vụ thuê bản quyền phần mềm: trước 07 ngày kể từ ngày hết hạn.',
      'Dịch vụ SSL: trước 10 ngày kể từ ngày hết hạn.',
      'Tất cả dịch vụ khác không được đề cập bên trên: trước 10 ngày kể từ ngày hết hạn.',
    ],
    afterBullets: [
      'Hoster Việt Nam không thể và sẽ không chịu trách nhiệm pháp lý và bồi thường đối với bất kỳ tổn thất hoặc thiệt hại nào phát sinh do bạn không tuân thủ quy định này.',
    ],
  },
  {
    title: '5. Lưu trữ dữ liệu',
    paragraphs: [
      'Bạn hiểu và đồng ý rằng mọi dịch vụ đều có thể chứa lỗi gây rối, sai sót và các vấn đề khác có thể làm hư hỏng hệ thống, dữ liệu. Do đó bạn có trách nhiệm thực hiện việc sao lưu tất cả dữ liệu lưu trữ trên máy chủ của Hoster Việt Nam. Mọi mất mát, hư hỏng, lỗi về dữ liệu phát sinh trong suốt thời gian duy trì dịch vụ tại máy chủ của Hoster Việt Nam, chúng tôi không thể và sẽ không chịu trách nhiệm pháp lý và bồi thường đối với bất kỳ tổn thất hoặc thiệt hại nào phát sinh do bạn không tuân thủ quy định này.',
      'Bạn đồng ý rằng trước khi gửi yêu cầu hỗ trợ về kỹ thuật, bạn phải sao lưu tất cả dữ liệu tại thời điểm yêu cầu hỗ trợ kỹ thuật. Bạn đồng ý giữ cho Hoster Việt Nam, các công ty liên quan, nhân viên, các đối tác, nhà cung cấp, người bán hàng và các tổ chức cấp giấy phép của Hoster Việt Nam được vô hại đối với các yêu cầu bồi thường, bao gồm các khoản phí luật sư hợp lý của bất kỳ bên thứ ba nào, phát sinh từ việc bạn không tuân thủ quy định này.',
    ],
  },
  {
    title: '6. Tài khoản, mật khẩu và sự bảo mật',
    paragraphs: [
      'Bạn và nhân viên được bạn ủy quyền có trách nhiệm giữ kín mật khẩu và tài khoản, và hoàn toàn chịu trách nhiệm đối với tất cả các hoạt động diễn ra thông qua việc sử dụng mật khẩu hoặc tài khoản của bạn. Bạn đồng ý:',
    ],
    bullets: [
      'Thông báo ngay cho Hoster Việt Nam về bất kỳ trường hợp nào sử dụng trái phép mật khẩu hoặc tài khoản của bạn hoặc bất kỳ trường hợp nào khác vi phạm sự bảo mật.',
      'Bảo đảm rằng bạn luôn thoát khỏi tài khoản của mình sau mỗi lần sử dụng.',
    ],
    afterBullets: [
      'Hoster Việt Nam không thể và sẽ không chịu trách nhiệm đối với bất kỳ tổn thất hoặc thiệt hại nào phát sinh do bạn không tuân thủ quy định này.',
    ],
  },
  {
    title: '7. Hỗ trợ kỹ thuật',
    paragraphs: [
      `Bạn chịu trách nhiệm trả lời các thắc mắc và khiếu nại của các bên thứ ba liên quan đến bạn hoặc việc sử dụng dịch vụ bên thứ ba và bạn tự chịu chi phí khi cung cấp các dịch vụ đó. Theo các điều khoản và điều kiện của thỏa thuận này, chúng tôi sẽ cung cấp các dịch vụ hỗ trợ kỹ thuật cho người quản lý được chỉ định của bạn theo các nguyên tắc hỗ trợ áp dụng cho dịch vụ. Trước khi yêu cầu hỗ trợ, bạn sẽ cố gắng tự sửa lỗi, trục trặc kỹ thuật, sai sót về chức năng hoặc lỗi kết nối mạng. Sau đó, người quản lý được bạn chỉ định có thể gửi văn bản yêu cầu hỗ trợ kỹ thuật tới ${SITE_INFO.email}, qua trung tâm trợ giúp trực tuyến livesupport.hoster.vn hoặc các URL mà chúng tôi cung cấp.`,
    ],
  },
  {
    title: '8. Quyền tạm ngưng và chấm dứt cung cấp dịch vụ',
    paragraphs: [
      'Chúng tôi có toàn quyền ngưng cung cấp dịch vụ mà không hoàn lại bất kỳ một chi phí nào trong các trường hợp sau:',
    ],
    bullets: [
      'Bạn sử dụng dịch vụ vào bất kỳ mục đích/hình thức nào vi phạm pháp luật Việt Nam.',
      'Bạn sử dụng dịch vụ để gây tổn hại cho trẻ vị thành niên dưới bất kỳ hình thức nào.',
      'Bạn gửi, tạo liên kết hoặc trung chuyển các dữ liệu mang tính chất bất hợp pháp, đe dọa, lừa dối, thù hằn, xuyên tạc, nói xấu, tục tĩu, khiêu dâm, xúc phạm… hay các hình thức bị pháp luật Việt Nam ngăn cấm khác dưới bất kỳ cách thức nào.',
      'Bạn lưu trữ, truyền bá các dữ liệu cấu thành hoặc khuyến khích các hình thức phạm tội; hoặc vi phạm luật sáng chế, nhãn hiệu, quyền thiết kế, bản quyền hay bất kỳ quyền sở hữu trí tuệ hoặc quyền hạn nào của bất kỳ cá nhân nào.',
      'Bạn tải lên, đăng, gửi thư điện tử, truyền tải hoặc phương thức khác bất kỳ tài liệu chứa vi-rút phần mềm, mã máy tính, tập tin hoặc chương trình được thiết kế để gây cản trở, phá hỏng hoặc hạn chế chức năng của phần cứng, phần mềm máy tính hoặc thiết bị viễn thông.',
      'Bạn có hành động gian lận hoặc trái phép, cho dù có liên quan tới một nhà cung cấp sản phẩm và dịch vụ là bên thứ ba trên dịch vụ hoặc ở nơi khác.',
      'Bạn mạo nhận là bất kỳ cá nhân hoặc tổ chức nào, bao gồm nhưng không giới hạn đối với viên chức, trưởng nhóm quản lý diễn đàn, hướng dẫn viên, người quản trò hoặc nhân viên của Hoster Việt Nam, hoặc tuyên truyền giả dối hay xuyên tạc tư cách của một cá nhân hoặc tổ chức.',
      'Bạn khai thác dịch vụ được cung cấp dạng chia sẻ trên cùng một máy chủ (Web Hosting, Email Hosting…) vượt quá mức tài nguyên quy định cho mỗi loại hình dịch vụ.',
      'Bạn vi phạm các chính sách về gửi thư rác theo Nghị định 90/2008/NĐ-CP ngày 13/08/2008 của Chính phủ về chống thư rác.',
    ],
  },
  {
    title: '9. Lợi ích của bên thứ ba',
    paragraphs: [
      'Bạn đồng ý rằng, ngoại trừ trường hợp được quy định rõ ràng khác đi trong HTP này, sẽ không có lợi ích của bên thứ ba theo thỏa thuận này.',
    ],
  },
  {
    title: '10. Bồi thường',
    paragraphs: [
      'Bạn đồng ý bồi thường và giữ cho Hoster Việt Nam và các công ty mẹ, công ty con, các công ty liên kết và các công ty liên quan, các tổ chức liên kết, các viên chức, các đại diện, nhân viên, các đối tác, nhà cung cấp, người bán hàng, các tổ chức cấp giấy phép của Hoster Việt Nam được vô hại đối với các yêu cầu bồi thường, bao gồm các khoản phí luật sư hợp lý, của bất kỳ bên thứ ba nào do hoặc phát sinh từ nội dung mà bạn gửi, đăng, truyền tải hoặc cung cấp dưới hình thức khác qua dịch vụ, phát sinh từ việc bạn sử dụng dịch vụ, việc bạn liên kết tới dịch vụ, việc bạn vi phạm HTP hoặc vi phạm bất kỳ quyền nào của người khác, hoặc vi phạm luật pháp hiện hành.',
    ],
  },
  {
    title: '11. Giới hạn trách nhiệm',
    paragraphs: [
      'Bạn hiểu rõ ràng và đồng ý rằng Hoster Việt Nam và các công ty mẹ, công ty con, các chi nhánh và các công ty liên quan, các tổ chức liên kết, các viên chức, các nhân viên, các đại diện, các đối tác và các tổ chức cấp giấy phép sẽ không chịu trách nhiệm trước bạn đối với các thiệt hại trực tiếp, gián tiếp, vô ý, đặc biệt, là hậu quả hoặc điển hình, bao gồm nhưng không giới hạn đối với các thiệt hại về lợi nhuận, uy tín, việc sử dụng, dữ liệu hoặc các thiệt hại vô hình khác (ngay cả khi Hoster Việt Nam hoặc các tổ chức cấp giấy phép, người cung cấp, người bán hàng, công ty mẹ, công ty con, các chi nhánh và các công ty liên quan, các tổ chức liên kết, các viên chức, các đại diện hoặc các nhân viên đã được tư vấn về khả năng có thể xảy ra các thiệt hại đó), phát sinh từ: (i) dịch vụ, các tài liệu và các sản phẩm; (ii) khả năng sử dụng được hoặc không thể sử dụng được của dịch vụ; (iii) chi phí mua các hàng hóa và dịch vụ thay thế do bất kỳ hàng hóa, dữ liệu, thông tin hoặc dịch vụ được mua hoặc có được hoặc các thông điệp nhận được hay giao dịch được thực hiện thông qua hoặc từ dịch vụ; (iv) việc truy cập trái phép hoặc sửa đổi các dữ liệu hoặc thông tin mà bạn truyền tải; (v) xác nhận hoặc hành động của bất kỳ bên thứ ba nào trên dịch vụ; (vi) mọi sản phẩm hoặc dịch vụ bị bác bỏ hoặc các thông điệp được gửi hoặc nhận được bằng cách sử dụng dịch vụ; hoặc (vii) bất kỳ vấn đề nào khác liên quan tới dịch vụ, các tài liệu hoặc các sản phẩm. Không quy định nào trong HTP sẽ hạn chế nghĩa vụ của chúng tôi hoặc các tổ chức cấp giấy phép, nhà cung cấp, người bán hàng, công ty mẹ, công ty con, các chi nhánh và các công ty liên quan, các tổ chức liên kết, các viên chức, các đại diện hoặc các nhân viên đối với trường hợp tử vong hoặc thương tích cá nhân phát sinh do sơ suất của chúng tôi hoặc sơ suất của họ.',
    ],
  },
  {
    title: '12. Dịch vụ miễn phí',
    paragraphs: [
      'Trong phạm vi được cho phép, Hoster Việt Nam có thể cung cấp một hoặc nhiều dịch vụ miễn phí cho người dùng. Bạn đồng ý rằng trên các dịch vụ miễn phí mà bạn đăng ký sử dụng do chúng tôi cung cấp, chúng tôi giữ toàn quyền phát hành các quảng cáo, bao gồm nhưng không giới hạn, lên màn hình hiển thị các dịch vụ miễn phí đó như: logo, banner, popup (cửa sổ bật lên), từ khóa, đường dẫn tới một website thứ ba v.v…',
      'Bạn có thể ngừng sử dụng dịch vụ của chúng tôi bất kỳ lúc nào, mặc dù chúng tôi sẽ rất tiếc khi bạn không còn sử dụng dịch vụ của chúng tôi nữa. Hoster Việt Nam cũng có thể ngừng cung cấp dịch vụ cho bạn hay thêm hoặc tạo ra những giới hạn mới cho dịch vụ của chúng tôi bất kỳ lúc nào.',
      'Hoster Việt Nam không ngừng thay đổi và cải tiến dịch vụ của mình. Chúng tôi có thể thêm hoặc xóa các chức năng hoặc tính năng và chúng tôi cũng có thể tạm ngừng hoặc ngừng hoàn toàn hay một phần một dịch vụ; chúng tôi sẽ thông báo trước cho bạn trong một thời gian hợp lý và tạo cơ hội để bạn đưa thông tin ra khỏi dịch vụ đó.',
    ],
  },
]

export default function ChinhSachSuDungPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffaf2] via-white to-white py-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#fc9a19]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1220px] px-6">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-[13.5px] text-[#667085]"
        >
          <Link href="/" className="transition-colors hover:text-[#e5830a]">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#98a2b3]" />
          <span className="font-semibold text-[#2b2f3a]">Chính sách sử dụng</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#1f2430] md:text-[44px]">
            Chính sách và quy định chung
          </h1>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#475467] text-pretty md:text-[18px]">
            Điều khoản thỏa thuận về sử dụng dịch vụ áp dụng tại Công ty Cổ phần Công nghệ và
            Truyền thông Duyên Hải – Hoster Việt Nam.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-[#e6e9ef] bg-white p-7 shadow-sm md:p-10">
          <div className="space-y-8 text-justify text-[15.5px] leading-relaxed text-[#344054]">
            {SECTIONS.map((sec) => (
              <div key={sec.title}>
                <h2 className="text-left text-[18.5px] font-bold text-[#1f2430]">{sec.title}</h2>
                <div className="mt-3 space-y-3">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-pretty">
                      {p}
                    </p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-3 space-y-2 border-l-2 border-[#fde8c5] pl-5 text-[15px] text-[#475467]">
                    {sec.bullets.map((b, idx) => (
                      <li key={idx} className="text-pretty">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.afterBullets && (
                  <div className="mt-3 space-y-3">
                    {sec.afterBullets.map((p, idx) => (
                      <p key={idx} className="text-pretty">
                        {p}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
