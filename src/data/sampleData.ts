import { UrdFormData } from '@/types/urd';

export const EMPTY_FORM: UrdFormData = {
  cover: {
    systemName: '',
    systemCode: '',
    featureName: '',
    featureCode: '',
    version: '1.0',
    unit: 'VNPT-IT-DTC',
    effectiveDate: new Date().toISOString().split('T')[0],
  },
  sectionA: {
    objective: '',
    scope: '',
    relatedDocs: [],
    glossary: [],
  },
  sectionB: {
    currentStatus: '',
    solutionValue: '',
    actors: [],
  },
  sectionC: {
    overallWorkflow: '',
    subsystems: [],
  },
  sectionD: {
    functional: {
      internalApis: [],
      externalApis: [],
      subFunctions: [],
    },
    report: {
      enabled: false,
      reports: [],
    },
    job: {
      enabled: false,
      jobs: [],
    },
  },
  sectionE: {
    selectedNfrs: [
      'Hiệu năng: Thời gian phản hồi API tra cứu hạ tầng P95 < 2.0s; tải đồng thời tối thiểu 5,000 CCU',
      'Bảo mật: Tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân, mã hóa dữ liệu CCCD/sinh trắc học lưu trữ bằng AES-256',
      'Phân quyền: Áp dụng cơ chế kiểm soát truy cập dựa trên vai trò (RBAC)',
      'Kiểm toán & Giám sát: Ghi nhật ký đầy đủ (Audit Log) mọi tác vụ tạo mới và cập nhật',
    ],
    customNfr: '',
  },
  sectionF: {
    milestones: [],
    riskManagement: '',
    aiDirectives: {
      proactiveExceptions: true,
      generateFlowDiagrams: true,
      strictVnptStandard: true,
    },
  },
};

export const SAMPLE_FORM_DATA: UrdFormData = {
  cover: {
    systemName: 'OneApp',
    systemCode: 'ONEAPP',
    featureName: 'Đăng ký dịch vụ Wi-Fi (Internet cáp quang FiberVNN) cho khách hàng mới',
    featureCode: 'DKWIFI',
    version: '1.0',
    unit: 'VNPT-IT-DTC',
    effectiveDate: '2025-06-01',
  },
  sectionA: {
    objective:
      'Soạn thảo đặc tả yêu cầu người dùng (URD) cho chức năng Đăng ký dịch vụ Wi-Fi (Internet cáp quang FiberVNN) trực tuyến trên ứng dụng OneApp, phục vụ đối tượng khách hàng cá nhân và hộ gia đình đăng ký mới thuận tiện, minh bạch.',
    scope:
      'Áp dụng trên ứng dụng di động OneApp (hệ điều hành iOS và Android), triển khai cung cấp dịch vụ trên phạm vi 63 Tỉnh/Thành phố toàn quốc; tích hợp liên thông với hệ thống quản lý hạ tầng mạng CABMAN, hệ thống điều hành sản xuất kinh doanh ĐHSXKD và giải pháp định danh khách hàng điện tử eKYC.',
    relatedDocs: [
      {
        id: 'doc-1',
        name: 'URD_ONEAPP_FRAMEWORK_v2.0',
        versionOrFigma: 'figma.com/@vnpt/oneapp-design-system',
        note: 'Tài liệu kiến trúc hệ thống và quy chuẩn thiết kế trải nghiệm người dùng OneApp',
      },
      {
        id: 'doc-2',
        name: 'API_SPEC_CABMAN_FIBER_v1.5',
        versionOrFigma: 'v1.5',
        note: 'Tài liệu đặc tả giao diện lập trình ứng dụng tra cứu năng lực hạ tầng cáp quang CABMAN',
      },
      {
        id: 'doc-3',
        name: 'QĐ-2024-VNPT-DKDV',
        versionOrFigma: 'Số 128/QĐ-VNPT-2024',
        note: 'Quy định quy trình hòa mạng và ký hợp đồng cung cấp dịch vụ viễn thông băng rộng cố định',
      },
    ],
    glossary: [
      {
        id: 'glo-1',
        term: 'FiberVNN',
        definition: 'Dịch vụ truy nhập Internet cáp quang băng rộng cố định do Tập đoàn VNPT cung cấp.',
      },
      {
        id: 'glo-2',
        term: 'CABMAN',
        definition: 'Hệ thống phần mềm quản lý hạ tầng kỹ thuật mạng ngoại vi và thuê bao viễn thông VNPT.',
      },
      {
        id: 'glo-3',
        term: 'ĐHSXKD',
        definition:
          'Hệ thống Điều hành Sản xuất Kinh doanh tích hợp điều phối đơn hàng, vật tư và nhân lực thi công.',
      },
      {
        id: 'glo-4',
        term: 'eKYC',
        definition:
          'Giải pháp xác thực định danh khách hàng điện tử tự động qua CCCD gắn chip và nhận diện sinh trắc học khuôn mặt.',
      },
      {
        id: 'glo-5',
        term: 'OTP',
        definition:
          'Mã xác thực một lần dùng để xác thực số điện thoại và hoàn tất ký hợp đồng dịch vụ điện tử.',
      },
    ],
  },
  sectionB: {
    currentStatus:
      'Hiện nay khách hàng có nhu cầu lắp đặt Wi-Fi cáp quang FiberVNN phải đến trực tiếp điểm giao dịch hoặc gọi tổng đài, việc khảo sát hạ tầng thủ công mất từ 1-2 ngày, thủ tục đối soát hồ sơ giấy tờ cồng kềnh, tỷ lệ hủy đơn cao do thời gian chờ đợi kéo dài.',
    solutionValue:
      'Cung cấp tính năng đăng ký trực tuyến 100% trên OneApp. Khách hàng chủ động chọn gói cước, nhập địa chỉ để hệ thống tự động kiểm tra hạ tầng khả dụng trong 5 giây qua CABMAN, xác thực CCCD qua eKYC và hẹn lịch lắp đặt. Giảm thời gian tiếp nhận từ 24h xuống dưới 3 phút, tăng tỷ lệ chốt hợp đồng và nâng cao trải nghiệm số.',
    actors: [
      {
        id: 'act-1',
        name: 'Khách hàng mới (Customer)',
        description: 'Người dùng cá nhân chưa có đường truyền hoặc khách hàng vãng lai đăng ký mới qua OneApp.',
        interactionScope: 'Chọn gói cước, ghim vị trí lắp đặt, chụp ảnh CCCD qua eKYC, nhận OTP và theo dõi tiến độ.',
      },
      {
        id: 'act-2',
        name: 'Giao dịch viên / NV Bán hàng (Sales Agent)',
        description: 'Nhân viên kinh doanh hỗ trợ tiếp nhận đơn hàng hoặc chăm sóc khách hàng trực tuyến.',
        interactionScope: 'Tra cứu thông tin đơn hàng, hỗ trợ giải quyết thắc mắc nếu khách hàng gặp lỗi khảo sát hạ tầng.',
      },
      {
        id: 'act-3',
        name: 'Kỹ thuật viên viễn thông (Field Technician)',
        description: 'Nhân viên kỹ thuật thực địa thuộc các Trung tâm Viễn thông (TTVT).',
        interactionScope: 'Nhận phiếu thi công từ ĐHSXKD, xuất kho thiết bị ONT/Modem, kéo cáp và nghiệm thu tại nhà khách hàng.',
      },
      {
        id: 'act-4',
        name: 'Quản trị viên hệ thống (Admin)',
        description: 'Cán bộ kỹ thuật và vận hành OneApp thuộc VNPT-IT-DTC.',
        interactionScope: 'Giám sát tiến trình tích hợp, cấu hình danh mục gói cước và theo dõi báo cáo phân tích hiệu năng.',
      },
    ],
  },
  sectionC: {
    overallWorkflow:
      'Luồng nghiệp vụ tổng thể gồm 5 giai đoạn liên hoàn: (1) Khách hàng chọn gói cước và nhập địa chỉ lắp đặt trên ứng dụng OneApp; (2) OneApp tự động gọi API CABMAN kiểm tra độ phủ hạ tầng và số port quang khả dụng; (3) Khách hàng thực hiện định danh điện tử eKYC chụp ảnh 2 mặt CCCD và đối soát sinh trắc học; (4) Khách hàng chọn khung giờ hẹn thi công và xác nhận mã OTP ký hợp đồng điện tử; (5) OneApp khởi tạo đơn hàng sang hệ thống ĐHSXKD để điều phối kỹ thuật viên lắp đặt thực địa và gửi SMS thông báo mã theo dõi cho khách hàng.',
    subsystems: [
      {
        id: 'subsys-1',
        name: 'Phân hệ Tiếp nhận & Khảo sát hạ tầng cáp',
        urdCode: 'URD-1.1',
        subProcesses: [
          {
            id: 'proc-1',
            name: '1.1. Tra cứu và định vị địa chỉ lắp đặt',
            description:
              'Khách hàng nhập địa chỉ chi tiết hoặc chọn vị trí trên bản đồ GPS; OneApp chuẩn hóa dữ liệu địa chỉ 4 cấp (Tỉnh/Thành phố, Quận/Huyện, Phường/Xã, Đường/Thôn/Xóm).',
          },
          {
            id: 'proc-2',
            name: '1.2. Khảo sát tự động cổng cáp quang qua CABMAN',
            description:
              'OneApp gửi tọa độ GPS và địa chỉ sang CABMAN để tra cứu hộp Splitter gần nhất, tính toán khoảng cách cáp và xác nhận còn port quang khả dụng trong bán kính phục vụ.',
          },
        ],
      },
      {
        id: 'subsys-2',
        name: 'Phân hệ Định danh & Ký hợp đồng điện tử',
        urdCode: 'URD-1.2',
        subProcesses: [
          {
            id: 'proc-3',
            name: '2.1. Xác thực danh tính điện tử eKYC',
            description:
              'Khách hàng chụp ảnh mặt trước, mặt sau thẻ CCCD gắn chip và quét khuôn mặt; hệ thống eKYC bóc tách dữ liệu OCR và đối soát nhận diện chống giả mạo liveness.',
          },
          {
            id: 'proc-4',
            name: '2.2. Xác nhận hợp đồng và ký số bằng OTP',
            description:
              'Hệ thống hiển thị bản thỏa thuận dịch vụ điện tử; khách hàng xác nhận số điện thoại liên hệ và nhập mã xác thực OTP 6 số để hoàn thành giao kết hợp đồng.',
          },
        ],
      },
      {
        id: 'subsys-3',
        name: 'Phân hệ Điều hành đơn hàng & Phối hợp thi công',
        urdCode: 'URD-1.3',
        subProcesses: [
          {
            id: 'proc-5',
            name: '3.1. Đồng bộ dữ liệu đơn hàng sang ĐHSXKD',
            description:
              'Sau khi khách hàng ký kết hợp đồng thành công, OneApp tự động chuyển đổi thông tin thành phiếu yêu cầu thi công trên ĐHSXKD để bàn giao Trung tâm Viễn thông sở tại.',
          },
        ],
      },
    ],
  },
  sectionD: {
    functional: {
      internalApis: [
        {
          id: 'api-in-1',
          endpoint: '/api/v1/wifi/packages/search',
          method: 'POST',
          description:
            'Tra cứu danh sách gói cước Wi-Fi (FiberVNN) khả dụng theo khu vực địa lý, băng thông và chính sách ưu đãi trả trước.',
        },
        {
          id: 'api-in-2',
          endpoint: '/api/v1/wifi/orders/create',
          method: 'POST',
          description:
            'Tiếp nhận yêu cầu đăng ký lắp đặt mới, lưu trữ thông tin khách hàng, gói dịch vụ và tọa độ địa chỉ tạm thời.',
        },
        {
          id: 'api-in-3',
          endpoint: '/api/v1/wifi/orders/{orderId}/status',
          method: 'GET',
          description:
            'Truy vấn tiến độ trạng thái xử lý đơn hàng (Mới tạo, Đang thi công, Đã phát sóng, Hoàn tất hoặc Huỷ).',
        },
      ],
      externalApis: [
        {
          id: 'api-ex-1',
          name: 'check_fiber_port',
          method: 'POST',
          providingSystem: 'CABMAN',
          description:
            'Input: Tọa độ GPS (lat, long), mã phường xã. Output: Danh sách hộp cáp gần nhất, khoảng cách cáp (mét), số lượng port còn trống (available_ports).',
        },
        {
          id: 'api-ex-2',
          name: 'verify_ekyc',
          method: 'POST',
          providingSystem: 'eKYC Core VNPT',
          description:
            'Input: Ảnh CCCD 2 mặt dạng base64, video quét khuôn mặt. Output: Thông tin cá nhân OCR, độ khớp sinh trắc học (>90%), cờ cảnh báo rủi ro giả mạo.',
        },
        {
          id: 'api-ex-3',
          name: 'create_wifi_order',
          method: 'POST',
          providingSystem: 'ĐHSXKD',
          description:
            'Input: Mã hồ sơ OneApp, thông tin khách hàng, gói cước, cổng cáp CABMAN dự kiến, lịch hẹn lắp đặt. Output: Mã phiếu thi công ĐHSXKD (ticket_id).',
        },
      ],
      subFunctions: [
        {
          id: 'func-1',
          name: '2.1. Khảo sát hạ tầng và kiểm tra khả năng lắp đặt',
          objective:
            'Cho phép khách hàng nhập vị trí lắp đặt mong muốn và nhận kết quả kiểm tra hạ tầng cáp quang tự động tức thì.',
          steps: [
            {
              id: 'step-1',
              stepNumber: 1,
              actor: 'Khách hàng',
              action: 'Khách hàng nhập số nhà, tên đường hoặc ghim vị trí trực tiếp trên bản đồ GPS trên giao diện OneApp.',
            },
            {
              id: 'step-2',
              stepNumber: 2,
              actor: 'Hệ thống OneApp',
              action: 'Chuẩn hóa địa chỉ và gửi yêu cầu tới API CABMAN check_fiber_port kèm tọa độ GPS.',
            },
            {
              id: 'step-3',
              stepNumber: 3,
              actor: 'Hệ thống OneApp',
              action:
                'Nếu CABMAN trả về trạng thái CÒN_PORT: Hiển thị thông báo "Hạ tầng sẵn sàng! Khoảng cách kéo cáp ước tính <khoảng_cách>m" và tự động điều hướng sang bước chọn gói cước.',
            },
            {
              id: 'step-4',
              stepNumber: 4,
              actor: 'Hệ thống OneApp',
              action:
                'Nếu CABMAN trả về HẾT_PORT hoặc NGOÀI_VÙNG_PHỦ: Hiển thị thông báo "Khu vực của quý khách hiện đang chờ nâng cấp hạ tầng. Nhân viên VNPT sẽ liên hệ hỗ trợ trong 24h" và ghi nhận thông tin vào danh sách nhu cầu chờ.',
            },
          ],
          figmaUrl: 'https://figma.com/@vnpt/oneapp-wifi-flow#screen-geo-survey',
          businessRules:
            '- Bắt buộc chuẩn hóa địa chỉ theo dữ liệu hành chính quốc gia 4 cấp.\n- Khoảng cách từ hộp Splitter đến địa chỉ khách hàng không vượt quá 300 mét đối với hạ tầng đô thị.\n- Thông báo lỗi nguyên văn khi không có hạ tầng: "Rất tiếc! Khu vực của Quý khách hiện chưa có hạ tầng cáp quang khả dụng. Nhân viên VNPT sẽ liên hệ tư vấn giải pháp thay thế."',
          uiFields:
            'Tỉnh/Thành phố, Quận/Huyện, Phường/Xã, Địa chỉ chi tiết, Tọa độ GPS (kinh độ, vĩ độ), Thời gian khảo sát mong muốn.',
        },
        {
          id: 'func-2',
          name: '2.2. Định danh khách hàng eKYC và Ký số hợp đồng',
          objective:
            'Xác thực chính xác danh tính chủ hợp đồng và hoàn tất giao kết hợp đồng dịch vụ viễn thông điện tử theo quy định của Bộ Thông tin & Truyền thông.',
          steps: [
            {
              id: 'step-5',
              stepNumber: 1,
              actor: 'Khách hàng',
              action: 'Chụp ảnh mặt trước và mặt sau thẻ Căn cước công dân (CCCD) gắn chip theo hướng dẫn của khung ngắm trên màn hình.',
            },
            {
              id: 'step-6',
              stepNumber: 2,
              actor: 'Khách hàng',
              action: 'Quay mặt trái, phải và chớp mắt theo chỉ dẫn để xác thực sinh trắc học liveness.',
            },
            {
              id: 'step-7',
              stepNumber: 3,
              actor: 'Hệ thống OneApp',
              action:
                'Gửi dữ liệu sang hệ thống eKYC Core. Nếu độ tương đồng khuôn mặt >= 90% và giấy tờ hợp lệ: Chuyển sang màn hình xem hợp đồng. Nếu thất bại quá 3 lần: Chuyển sang chế độ hỗ trợ viên trực tiếp.',
            },
            {
              id: 'step-8',
              stepNumber: 4,
              actor: 'Khách hàng',
              action: 'Đọc dự thảo hợp đồng điện tử dịch vụ FiberVNN và bấm nút "Đồng ý ký hợp đồng".',
            },
            {
              id: 'step-9',
              stepNumber: 5,
              actor: 'Khách hàng & OneApp',
              action:
                'Hệ thống gửi mã OTP 6 số qua tin nhắn SMS tới số điện thoại khách hàng; khách hàng nhập mã OTP chính xác trong vòng 120 giây để hoàn tất ký số.',
            },
          ],
          figmaUrl: 'https://figma.com/@vnpt/oneapp-wifi-flow#screen-ekyc-contract',
          businessRules:
            '- Độ tuổi đăng ký phải từ đủ 18 tuổi căn cứ theo ngày sinh trên CCCD.\n- Mỗi số điện thoại nhận tối đa 5 mã OTP trong vòng 24 giờ.\n- Thông báo lỗi khi mã OTP hết hạn: "Mã xác thực đã hết hiệu lực. Quý khách vui lòng chọn \'Gửi lại mã OTP\' để tiếp tục."',
          uiFields:
            'Ảnh chụp mặt trước CCCD, Ảnh chụp mặt sau CCCD, Số CCCD, Họ và tên, Ngày sinh, Địa chỉ thường trú, Số điện thoại nhận OTP.',
        },
      ],
    },
    report: {
      enabled: true,
      reports: [
        {
          id: 'rep-1',
          groupName: '1. Nhóm Báo cáo Quản trị Đơn hàng Phát triển mới FiberVNN',
          name: '1.1. Báo cáo Chi tiết Đơn hàng Đăng ký Lắp đặt Wi-Fi qua OneApp',
          objective:
            'Giám sát toàn diện số lượng đơn hàng phát sinh trực tuyến, tiến độ thi công lắp đặt và tỷ lệ hoàn công theo ngày/tháng trên từng địa bàn tỉnh/thành.',
          filters:
            'Khoảng thời gian (Từ ngày - Đến ngày), Tỉnh/Thành phố, Trạng thái đơn hàng (Mới tạo, Đang thi công, Đã nghiệm thu, Hủy đơn), Gói cước.',
          processingLogic:
            'Tổng hợp dữ liệu đơn hàng từ bảng orders của OneApp kết nối đối soát với trạng thái nghiệm thu thực tế được trả về từ hệ thống ĐHSXKD. Tự động tính chỉ số thời gian xử lý trung bình (Lead Time) từ lúc khách đăng ký đến khi phát sóng Wi-Fi.',
          outputs:
            'Danh sách cột: Mã đơn hàng, Tên khách hàng, SĐT, Địa chỉ lắp đặt, Gói cước đăng ký, Thời gian đặt hàng, Trạng thái CABMAN, Thời gian nghiệm thu, Tên kỹ thuật viên phụ trách, Ghi chú. Hỗ trợ xuất file định dạng Excel (.xlsx) chuẩn mẫu VNPT và xem biểu đồ trên Dashboard.',
        },
      ],
    },
    job: {
      enabled: true,
      jobs: [
        {
          id: 'job-1',
          name: '1. Job Quét Hủy Đơn Hàng Quá Hạn Chờ Ký Hợp Đồng OTP (CancelPendingOrdersJob)',
          objective:
            '1.1. Mục tiêu, phạm vi: Tự động giải phóng cổng hạ tầng cáp quang (port) đã giữ chỗ trên CABMAN và hủy các đơn hàng chưa hoàn tất xác thực OTP sau thời hạn quy định.',
          businessLogic:
            '1.2. Mô tả chi tiết nghiệp vụ: Tiến trình tự động quét toàn bộ đơn hàng ở trạng thái PENDING_OTP có thời gian tạo vượt quá 48 giờ. Cập nhật trạng thái đơn hàng thành EXPIRED, gọi API CABMAN release_fiber_port để trả lại port khả dụng cho khách hàng khác, gửi thông báo push notification/SMS báo khách hàng đơn đã hủy và ghi log kiểm toán hệ thống.',
          configParams:
            '1.3. Tham số cấu hình:\n- Chu kỳ thực thi (Cron expression): 0 0 23 * * ? (chạy định kỳ vào 23:00 hàng ngày)\n- Thời gian hết hạn (Expiration threshold): 48 giờ kể từ lúc tạo đơn\n- Kích thước lô xử lý (Batch size): 200 bản ghi/lần chạy\n- Ghi chú bảo mật: Toàn bộ thông tin cấu hình kết nối DB và tài khoản gọi API dùng biến môi trường (Environment Variables), tuyệt đối không để lộ mật khẩu hay token bảo mật.',
        },
      ],
    },
  },
  sectionE: {
    selectedNfrs: [
      'Hiệu năng: Thời gian phản hồi API tra cứu hạ tầng P95 < 2.0s; tải đồng thời tối thiểu 5,000 CCU',
      'Bảo mật: Tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân, mã hóa dữ liệu CCCD/sinh trắc học lưu trữ bằng AES-256',
      'Phân quyền: Áp dụng cơ chế kiểm soát truy cập dựa trên vai trò (RBAC) cho nhân viên kinh doanh, kỹ thuật viên và admin',
      'Kiểm toán & Giám sát: Ghi nhật ký đầy đủ (Audit Log) mọi tác vụ tạo mới, cập nhật đơn hàng và tra cứu dữ liệu khách hàng',
      'Chống trùng giao dịch (Idempotency): Áp dụng Idempotency Key cho API khởi tạo đơn hàng và thanh toán nhằm ngăn ngừa gửi lặp dữ liệu',
    ],
    customNfr:
      'Hệ thống đáp ứng chuẩn ONEAPP_Yêu cầu phi chức năng v2.1. Đảm bảo tính khả dụng cao High Availability (HA) 99.9% không gián đoạn dịch vụ vào các khung giờ cao điểm đăng ký.',
  },
  sectionF: {
    milestones: [
      {
        id: 'mile-1',
        taskName: 'Hoàn thiện tài liệu URD & phê duyệt thiết kế giao diện Figma',
        leadUnit: 'VNPT-IT-DTC',
        coordinatingUnit: 'Khối Kinh doanh KHDN/KHCN',
        expectedTimeline: '01/06/2025 - 15/06/2025',
      },
      {
        id: 'mile-2',
        taskName: 'Phát triển API OneApp và tích hợp hệ thống CABMAN, eKYC, ĐHSXKD',
        leadUnit: 'Đội Phát triển OneApp',
        coordinatingUnit: 'Đội CABMAN, ĐHSXKD',
        expectedTimeline: '16/06/2025 - 15/07/2025',
      },
      {
        id: 'mile-3',
        taskName: 'Kiểm thử tích hợp hệ thống (SIT) và nghiệm thu người dùng (UAT)',
        leadUnit: 'Đội QA/QC VNPT-IT',
        coordinatingUnit: 'Đơn vị kinh doanh & Kỹ thuật',
        expectedTimeline: '16/07/2025 - 30/07/2025',
      },
      {
        id: 'mile-4',
        taskName: 'Triển khai Golive thử nghiệm tại 3 Tỉnh/Thành và nhân rộng toàn quốc',
        leadUnit: 'Ban Điều hành OneApp',
        coordinatingUnit: 'Các VNPT Tỉnh/Thành phố',
        expectedTimeline: '01/08/2025 - 15/08/2025',
      },
    ],
    riskManagement:
      'Rủi ro nghẽn API kết nối CABMAN vào giờ cao điểm: Thiết lập bộ nhớ đệm (Redis Cache) cho thông tin hạ tầng theo khu vực và cơ chế Retry tự động có kiểm soát Exponential Backoff.',
    aiDirectives: {
      proactiveExceptions: true,
      generateFlowDiagrams: true,
      strictVnptStandard: true,
    },
  },
};
