(function () {
  "use strict";

  var KEY = "zephyr-site-lang";
  var currentLang = "en";

  var DICT = {
    "Zengfu Hou | Academic Homepage": "侯增福 | 学术主页",
    "About | Zengfu Hou": "关于 | 侯增福",
    "Resources | Zengfu Hou": "资源 | 侯增福",
    "Contact | Zengfu Hou": "联系 | 侯增福",
    "OpenCV 3.4.1 & Visual Studio 2017 Installation | Zengfu Hou": "OpenCV 3.4.1 与 Visual Studio 2017 安装教程 | 侯增福",
    "Matlab HDR File Generation for Remote Sensing Images | Zengfu Hou": "遥感图像 HDR 文件的 Matlab 自动生成 | 侯增福",
    "Reading Remote Sensing Images with GDAL in Python | Zengfu Hou": "使用 Python GDAL 读取遥感图像 | 侯增福",
    "Normal Distribution Curve & Confidence Interval with MATLAB | Zengfu Hou": "MATLAB 正态分布曲线与置信区间 | 侯增福",
    "Page Not Found | Zengfu Hou": "页面未找到 | 侯增福",

    "Home": "首页",
    "About": "关于",
    "Resources": "资源",
    "Contact": "联系",
    "Resources ↓": "资源 ↓",
    "View Profile": "查看主页",
    "Papers": "论文",
    "Patents": "专利",
    "Softwares": "软件著作权",
    "Reviewer roles": "审稿人经历",

    "Pattern Recognition & Hyperspectral Image Processing": "模式识别与高光谱图像处理",
    "Lecturer, Qinglan Scholar, School of Information and Electrical Engineering": "讲师、青蓝学者，信息与电气工程学院",
    "Lecturer, Qinglan Scholar, School of Information and Electrical Engineering Hebei University of Engineering": "讲师、青蓝学者，河北工程大学信息与电气工程学院",
    "Lecturer, Qinglan Scholar, School of Information and Electrical EngineeringHebei University of Engineering": "讲师、青蓝学者，信息与电气工程学院<br>河北工程大学",
    "Hebei University of Engineering": "河北工程大学",
    "Google Scholar": "谷歌学术",
    "Research Interests": "研究兴趣",
    "Hyperspectral Change Detection": "高光谱变化检测",
    "Morphological profiles, tensor decomposition, and deep learning for detecting changes in hyperspectral imagery.": "利用形态学剖面、张量分解与深度学习方法检测高光谱图像中的变化。",
    "Hyperspectral Anomaly Detection": "高光谱异常检测",
    "Collaborative representation, subspace methods, and spectral-spatial fusion for detecting anomalies without prior information.": "利用协同表示、子空间方法与光谱-空间融合，在无先验信息条件下检测异常目标。",
    "Hyperspectral Object Tracking": "高光谱目标跟踪",
    "Siamese networks, tensor sparse correlation filters, and deep learning for hyperspectral video tracking.": "利用孪生网络、张量稀疏相关滤波与深度学习方法开展高光谱视频跟踪研究。",
    "Infrared Small Target Detection": "红外小目标检测",
    "Deep learning methods for detecting small targets in infrared imagery with complex backgrounds.": "利用深度学习方法检测复杂背景下的红外图像小目标。",
    "Image Quality Assessment": "图像质量评价",
    "Deep learning methods for evaluating the quality of images.": "利用深度学习方法评价图像质量。",
    "Selected Publications": "代表性论文",
    "View all publications →": "查看全部论文 →",
    "Quick Links": "快速链接",
    "GitHub": "GitHub",
    "Open-source codes and projects": "开源代码与项目",
    "Publication list and citations": "论文列表与引用",
    "DBLP": "DBLP",
    "Bibliography database": "文献数据库",
    "Chinese technical blog": "中文技术博客",
    "Zengfu Hou · © 2021–2026. All rights reserved.": "侯增福 · © 2021–2026。保留所有权利。",

    "About Me": "个人简介",
    "Curriculum Vitae, Publications & Professional Activities": "简历、论文与学术活动",
    "Biography": "个人简介",
    "Zengfu Hou (侯增福) received his Ph.D. from Beijing Institute of Technology (BIT) in June 2023, majoring in Information and Communication Engineering. From July 2023 to June 2025, he was employed by Beijing Honor Terminal Co., Ltd. as a senior engineer in graphics and image algorithm. He is currently a lecturer and Qinglan Scholar at the School of Information and Electrical Engineering, Hebei University of Engineering (HUE). His research interests are pattern recognition and hyperspectral image processing, including anomaly detection, target detection, change detection, object tracking, infrared small target detection, and image quality assessment.": "<b>Zengfu Hou (侯增福)</b>于2023年6月在北京理工大学获得信息与通信工程专业博士学位。2023年7月至2025年6月，在北京荣耀终端有限公司担任图形与图像算法高级工程师。现为河北工程大学信息与电气工程学院讲师、青蓝学者。研究兴趣为模式识别与高光谱图像处理，包括异常检测、目标检测、变化检测、目标跟踪、红外小目标检测与图像质量评价。",
    "received his Ph.D. from Beijing Institute of Technology (BIT) in June 2023, majoring in Information and Communication Engineering. From July 2023 to June 2025, he was employed by Beijing Honor Terminal Co., Ltd. as a senior engineer in graphics and image algorithm. He is currently a lecturer and Qinglan Scholar at the School of Information and Electrical Engineering, Hebei University of Engineering (HUE). His research interests are pattern recognition and hyperspectral image processing, including anomaly detection, target detection, change detection, object tracking, infrared small target detection, and image quality assessment.": "于2023年6月在北京理工大学获得信息与通信工程专业博士学位。2023年7月至2025年6月，在北京荣耀终端有限公司担任图形与图像算法高级工程师。现为河北工程大学信息与电气工程学院讲师、青蓝学者。研究兴趣为模式识别与高光谱图像处理，包括异常检测、目标检测、变化检测、目标跟踪、红外小目标检测与图像质量评价。",
    "Education": "教育经历",
    "Ph.D. in Information and Communication Engineering, Beijing Institute of Technology, 2023": "信息与通信工程博士，北京理工大学，2023年",
    "Experience": "工作经历",
    "Lecturer, Qinglan Scholar, School of Information and Electrical Engineering, Hebei University of Engineering, 2025–present": "讲师、青蓝学者，河北工程大学信息与电气工程学院，2025年至今",
    "Senior Engineer (Graphics and Image Algorithm), Beijing Honor Terminal Co., Ltd., 2023–2025": "高级工程师（图形与图像算法），北京荣耀终端有限公司，2023–2025年",
    "Publications": "论文",
    "Journal Publications": "期刊论文",
    "Conference Publications": "会议论文",
    "Corresponding": "通信作者",
    "Co-corresponding": "共同通信作者",
    "Co-first": "共同第一作者",
    "Preprint": "预印本",
    "Paper": "论文",
    "Code": "代码",
    "Software Development": "软件开发",
    "The following are some software tools developed in recent years based on Python and MATLAB. All rights reserved. Currently, these are protected by copyright, and some have been delivered to enterprise departments for application.": "以下为近年来基于 Python 和 MATLAB 开发的部分软件工具。保留所有权利。目前这些软件受版权保护，其中部分已交付企业部门应用。",
    "Development for hyperspectral imagery anomaly detection and target detection. [Python]": "面向高光谱图像异常检测与目标检测的开发。[Python]",
    "Development for infrared imagery testing and analysis access. [Python]": "面向红外图像测试与分析接入的开发。[Python]",
    "Development for infrared small target detection. [MATLAB]": "面向红外小目标检测的开发。[MATLAB]",
    "Development for hyperspectral change detection. [Python]": "面向高光谱变化检测的开发。[Python]",
    "Development for hyperspectral anomaly detection. [Python]": "面向高光谱异常检测的开发。[Python]",
    "Development for hyperspectral change detection by deep learning methods. [Python]": "基于深度学习方法的高光谱变化检测开发。[Python]",
    "Development for infrared small target detection by deep learning method. [Python]": "基于深度学习方法的红外小目标检测开发。[Python]",
    "Professional Affiliations": "学术兼职",
    "Served as an active reviewer for the following journals and conferences:": "担任以下期刊与会议审稿人：",

    "Datasets & Open-Source Codes": "数据集与开源代码",
    "Datasets": "数据集",
    "Anomaly Detection": "异常检测",
    "Target Detection": "目标检测",
    "Change Detection": "变化检测",
    "Object Tracking": "目标跟踪",
    "Open-Source Codes": "开源代码",
    "Tutorials": "教程",
    "Provided by Prof. Xudong Kang. Mainly used for hyperspectral anomaly detection research.": "由康旭东教授提供，主要用于高光谱异常检测研究。",
    "Website →": "网站 →",
    "Provided by Mr. Donglei Ma and Dr. Zengfu Hou. For hyperspectral anomaly detection. If you use this dataset, please cite the related papers.": "由马东雷先生与侯增福博士提供，用于高光谱异常检测。如使用该数据集，请引用相关论文。",
    "Google Drive": "谷歌网盘",
    "Baidu Netdisk (g7wu)": "百度网盘（g7wu）",
    "Baidu Netdisk (41bf)": "百度网盘（41bf）",
    "A standard hyperspectral dataset providing data and evaluation services for target finding algorithms, available for free after registration.": "标准高光谱数据集，为目标检测算法提供数据与评测服务，注册后可免费使用。",
    "Multiple hyperspectral change detection datasets available for download via Baidu Netdisk.": "多个高光谱变化检测数据集可通过百度网盘下载。",
    "Morphological Profiles": "形态学剖面",
    "Morphological Feature Extraction": "形态学特征提取",
    "Max-Tree & Min-Tree Morphological Feature Extraction": "基于最大树与最小树的形态学特征提取",
    "C++ implementation for morphological feature extraction using max-tree/min-tree, provided by Prof. Lu Li and modified by Dr. Zengfu Hou. Related paper: Hyperspectral Change Detection Based on Multiple Morphological Profiles (IEEE TGRS, 2021).": "基于最大树/最小树的形态学特征提取 C++ 实现，由李路教授提供，侯增福博士修改。相关论文：Hyperspectral Change Detection Based on Multiple Morphological Profiles（IEEE TGRS, 2021）。",
    "MATLAB codes for hyperspectral anomaly detection. Related paper: Anomaly Detection for Hyperspectral Imagery Based on the Regularized Subspace Method and Collaborative Representation (Remote Sensing, 2019).": "高光谱异常检测 MATLAB 代码。相关论文：Anomaly Detection for Hyperspectral Imagery Based on the Regularized Subspace Method and Collaborative Representation（Remote Sensing, 2019）。",
    "MATLAB codes for hyperspectral anomaly detection based on low-rank representation with spatial constraint. Related paper (Remote Sensing, 2019).": "基于空间约束低秩表示的高光谱异常检测 MATLAB 代码。相关论文：Remote Sensing, 2019。",
    "MATLAB codes for multipixel anomaly detection with unknown pattern. Related paper: IEEE TNNLS, 2022.": "未知模式多像元异常检测 MATLAB 代码。相关论文：IEEE TNNLS, 2022。",
    "MATLAB codes for collaborative representation with background purification and saliency weight. Related paper: Science China Information Sciences, 2022.": "结合背景净化与显著性权重的协同表示 MATLAB 代码。相关论文：Science China Information Sciences, 2022。",
    "MATLAB codes for spectral-spatial fusion anomaly detection. Preprint: arXiv:2202.11889.": "光谱-空间融合异常检测 MATLAB 代码。预印本：arXiv:2202.11889。",
    "MATLAB and C++ codes for hyperspectral change detection based on morphological profiles. Related paper: IEEE TGRS, 2021.": "基于形态学剖面的高光谱变化检测 MATLAB 与 C++ 代码。相关论文：IEEE TGRS, 2021。",
    "MATLAB codes for three-order Tucker decomposition and reconstruction detector for unsupervised change detection. Related paper: IEEE JSTARS, 2021.": "基于三阶 Tucker 分解与重构检测器的无监督变化检测 MATLAB 代码。相关论文：IEEE JSTARS, 2021。",
    "MATLAB codes for patch tensor-based change detection. Related paper: IEEE IGARSS, 2021.": "基于块张量的变化检测 MATLAB 代码。相关论文：IEEE IGARSS, 2021。",
    "MATLAB codes for spatial-spectral weighted and regularized tensor sparse correlation filter tracker. Related paper: IEEE TGRS, 2022.": "空间-光谱加权正则化张量稀疏相关滤波跟踪器 MATLAB 代码。相关论文：IEEE TGRS, 2022。",
    "Python codes for band attention grouping-based Siamese object tracking network. Related paper: IEEE TGRS, 2023.": "基于波段注意力分组的孪生目标跟踪网络 Python 代码。相关论文：IEEE TGRS, 2023。",
    "Technical notes originally published on this site. These pages now share the same layout as the rest of the site.": "最初发布于本站的技术笔记。这些页面现已与站点其他页面使用统一版式。",
    "Toolchain": "工具链",
    "Remote Sensing": "遥感",
    "Visualization": "可视化",
    "OpenCV 3.4.1 and Visual Studio 2017": "OpenCV 3.4.1 与 Visual Studio 2017",
    "A detailed installation and configuration guide for OpenCV 3.4.1 with Visual Studio 2017.": "OpenCV 3.4.1 与 Visual Studio 2017 的详细安装与配置指南。",
    "Read tutorial →": "阅读教程 →",
    "Automatic HDR Generation in MATLAB": "使用 MATLAB 自动生成 HDR 文件",
    "MATLAB program for automatically generating an HDR file when saving a remote sensing image.": "保存遥感图像时自动生成 HDR 文件的 MATLAB 程序。",
    "Reading Remote Sensing Images with GDAL": "使用 GDAL 读取遥感图像",
    "Using the GDAL library in Python to read remote sensing images.": "使用 Python GDAL 库读取遥感图像。",
    "Normal Distribution Curve in MATLAB": "MATLAB 正态分布曲线",
    "Drawing a normal distribution curve and its confidence interval with MATLAB.": "使用 MATLAB 绘制正态分布曲线及其置信区间。",
    "If any links are not available, please": "如果部分链接不可用，请",
    "contact me": "联系我",
    "by email.": "通过电子邮件。",

    "Contact Me": "联系我",
    "Get in Touch": "取得联系",
    "Want to get in touch? If you have any questions about my research or would like to collaborate, feel free to reach out through any of the channels below.": "欢迎联系。如果您对研究内容有疑问，或希望开展合作，请通过以下任一方式与我联系。",
    "Email": "邮箱",
    "(Primary email)": "（主要邮箱）",
    "(Affiliation email)": "（单位邮箱）",
    "Click to reveal full address": "点击显示完整地址",
    "Chinese technical articles": "中文技术文章",
    "Publications and citations": "论文与引用",
    "No. 19 Taiji Road, Handan Economic and Technological Development Zone, Hebei Province, China": "中国河北省邯郸经济技术开发区太极路19号",
    "Interactive map showing No. 19 Taiji Road, Handan Economic and Technological Development Zone, Hebei Province, China": "显示中国河北省邯郸经济技术开发区太极路19号的交互式地图",
    "Click the marker for the full address": "点击标记查看完整地址",

    "A Detailed Installation and Configuration Processing of OpenCV 3.4.1 and Visual Studio 2017": "OpenCV 3.4.1 与 Visual Studio 2017 详细安装与配置流程",
    "Posted by Zengfu Hou": "发布者：侯增福",
    "← Back to tutorials": "← 返回教程列表",
    "Welcome to exchange and study！": "欢迎交流学习！",
    "Due to the needs of research, I needs to use OpenCV to carry out related image processing work. However, It has taken a lot of detours in the process of installing and configuring opencv environment. In order to let the latecomers avoid detours, I decided to share my specific configuration process for reference.": "由于研究需要，我使用 OpenCV 开展相关图像处理工作。在 OpenCV 环境安装与配置过程中走了不少弯路。为避免后来者重复这些过程，我将具体配置流程整理如下，供参考。",
    "Tip：": "提示：",
    "Tip:": "提示：",
    "The installed OpenCV version needs to strictly correspond to the Visual Studio version to avoid unnecessary trouble.": "安装的 OpenCV 版本需要与 Visual Studio 版本严格对应，以避免不必要的麻烦。",
    "Version Requirements：": "版本要求：",
    "1. Download": "1. 下载",
    "Firstly, we need to download the relevant softwares. For your convenience, the following two download websites are given. You can download them according to your needs.": "首先需要下载相关软件。为方便起见，以下给出两个下载来源，可根据需要选择。",
    "1.1 Download VS 2017": "1.1 下载 VS 2017",
    "From microsoft website": "从微软官网下载",
    "Microsoft Link:": "微软链接：",
    "From the baidu netdisk": "从百度网盘下载",
    "Baidu netdisk link:": "百度网盘链接：",
    "Password:": "提取码：",
    "1.2 Download OpenCV": "1.2 下载 OpenCV",
    "From the opencv website(recommendation)": "从 OpenCV 官网下载（推荐）",
    "It is strongly recommended that readers download from the official website. Here, readers can download relevant versions according to their own needs, because I am using vs2017, which is compatible with opencv3.4.1. Therefore, opencv3.4.1 is taken as an example to illustrate. Firstly, from opencv website:": "强烈建议读者从官网下载。读者可根据需要选择相应版本；由于我使用的是与 opencv3.4.1 兼容的 VS2017，因此以下以 opencv3.4.1 为例进行说明。首先访问 OpenCV 官网：",
    "enter the opencv releases page to find the corresponding version, and click the download link of “windows”。And then it will jump to sourceforge.net website. Waiting a few seconds, the browser will automatically start to download, the processing will be a little longer, so you need to wait patiently.": "进入 OpenCV releases 页面找到对应版本，点击 Windows 下载链接。随后会跳转至 sourceforge.net 网站，等待数秒后浏览器将自动开始下载，过程可能稍长，请耐心等待。",
    "Opencv website:": "OpenCV 官网：",
    "2. Installation": "2. 安装",
    "The specific installation process is as follows:": "具体安装流程如下：",
    "2.1 the installation of VS 2017": "2.1 VS 2017 安装",
    "After downloading vs 2017, you will get an executable file to guide users to install. Double click the file to enter the installation page if there is no problem with the. Net Framework version.": "下载 VS2017 后将获得安装引导可执行文件。若 .NET Framework 版本无问题，双击该文件即可进入安装界面。",
    "Click the “continue” button directly, and a progress bar will pop up.": "直接点击“继续”按钮，随后会弹出进度条。",
    "After visual studio is ready, it will jump to the following page directly.": "Visual Studio 准备完成后，将直接跳转至以下页面。",
    "Vs 2017 not only supports C / C + + development, but also supports C #, F#, Visual Basic and other development languages. We don’t need to install all the components, just need to install \"desktop development using C ++\". At the same time, on this page, you can also select the storage location of vs 2017. It is recommended not to install it on disk C. you can select other disks. Then click installation directly. The installation process may take a while. Please wait patiently.": "VS2017 不仅支持 C/C++ 开发，还支持 C#、F#、Visual Basic 等语言。无需安装全部组件，只需选择“使用 C++ 的桌面开发”。同时可在该页面选择 VS2017 的安装位置，建议不要安装在 C 盘，可选择其他磁盘，然后直接点击安装。安装过程可能较久，请耐心等待。",
    "After the installation is completed, some computers will appear VS 2017 need to restart the computer. Save the saved information and restart it as required.": "安装完成后，部分计算机会提示 VS2017 需要重启。请保存信息后按要求重启。",
    "After the restart, you will find an icon called “Visual Studio 2017” in the \"Start Menu\", which proves that your installation is successful.": "重启后，若可在“开始菜单”中找到“Visual Studio 2017”图标，则说明安装成功。",
    "After successful installation, the first usage of VS 2017 requires simple configuration, including the development environment and the theme style. We use VS 2017, mainly for C / C + + program development, so select the option of \"Visual C ++\", as for the color theme, you can choose one from four, and then click the \"start visual studio\" button.": "安装成功后，首次使用 VS2017 需要进行简单配置，包括开发环境与主题样式。由于主要使用 VS2017 进行 C/C++ 程序开发，因此选择“Visual C++”选项；配色主题可从四种中选择一种，然后点击“启动 Visual Studio”按钮。",
    "Finally, wait a few minutes for VS2017 to start successfully!": "最后等待数分钟，VS2017 即可成功启动。",
    "2.2 the installation of OpenCV3.4.1": "2.2 OpenCV3.4.1 安装",
    "After installing VS2017, the following is the configuration and installation of OpenCV. Finding the previously downloaded installation package, double-click to run opencv-3.4.1-vc14_ Vc15.exe (this is actually a extraction process). When you install the file, the extraction path is asked. Extraction is the installation.": "安装 VS2017 后，接下来配置并安装 OpenCV。找到此前下载的安装包，双击运行 opencv-3.4.1-vc14_vc15.exe（实际上是解压过程）。运行时会要求选择解压路径，解压即完成安装。",
    "the extraction path do not contain Chinese characters and spaces.": "解压路径不要包含中文字符和空格。",
    "3. Environment Configuration": "3. 环境配置",
    "After installing VS2017 and opecv3.4.1, we need to configure them, especially opencv, because its installation process is actually a unzipping process, and its registry and environment variables are not automatically written. Therefore, we need to manually configure the environment variables before using them.": "安装 VS2017 与 opencv3.4.1 后需要进行配置，尤其是 OpenCV。由于其安装过程实质上是解压，注册表与环境变量不会自动写入，因此使用前需要手动配置环境变量。",
    "3.1 The setting of OpeCV environment variable": "3.1 OpenCV 环境变量设置",
    "Right-click this computer, select \"Properties\", select \"Advanced System Settings\" in the control panel, select \"Advanced\" in the pop-up system properties panel, and then select the bottom \"Environment Variables\". details as follows:": "右键“此电脑”，选择“属性”，在控制面板中选择“高级系统设置”，在弹出的系统属性面板中选择“高级”，然后点击底部的“环境变量”。具体如下：",
    "There are two ways to configure environment variables: one is to add them to user variables, the other is to add them to system variables. Here you can choose according to the needs of the readers.": "环境变量有两种配置方式：一是添加到用户变量，二是添加到系统变量。读者可根据需要选择。",
    "Difference:": "区别：",
    "in the user variable, only the user can use it, but other users of this computer can’t use it. In the system variables added to the entire computer, all users can use. Here I added it to the system variable. After selection, click the": "用户变量仅当前用户可用，本机其他用户无法使用；系统变量对整个计算机生效，所有用户均可使用。此处我添加到系统变量。选择后点击下方",
    "Edition button": "“编辑”按钮",
    "below to add the path.": "以添加路径。",
    "Fill in the path in the edit environment variable window, and add the": "在编辑环境变量窗口中填写路径，并将此前解压（安装）的 OpenCV 路径下的",
    "bin's path": "bin 路径",
    "under the previously unzipped (installed) opencv path to the path system environment variable. Here, add it according to your own storage path. Such as my storage path is": "添加到系统环境变量 Path 中。请根据实际存储路径添加，例如我的路径是",
    "3.2 Configuring Opencv in VS2017": "3.2 在 VS2017 中配置 OpenCV",
    "Open vs2017 and create a project.": "打开 VS2017 并创建项目。",
    "In the": "在",
    "New Project dialog box": "“新建项目”对话框",
    ", select an": "中，选择",
    "empty project": "“空项目”",
    ", modify the": "，修改",
    "name": "名称",
    "and": "和",
    "storage location": "存储位置",
    ", and click": "，然后点击",
    "OK": "确定",
    "After creating a project, in the": "创建项目后，在右侧",
    "property manager window(属性管理器)": "“属性管理器”窗口",
    "on the right, right-click to create a project and click": "中右键项目，点击",
    "properties(属性)": "“属性”",
    "to set it.": "进行设置。",
    "At this time, you can jump directly to the property page configuration window below.": "此时可直接跳转到下方的属性页配置窗口。",
    "Or open the property manager of the project. I configure it under debug x64. “视图” -> “其它窗口” -> “属性管理器”": "也可打开项目的属性管理器。我在 debug x64 下配置：“视图” -> “其他窗口” -> “属性管理器”。",
    "Next, right-click “debug | x64” in the opened property manager, and select “property (R)” in the pop-up menu": "接着在打开的属性管理器中右键“debug | x64”，在弹出菜单中选择“属性(R)”",
    "This operation can also jump to the configuration window of the property page below.": "该操作同样可跳转到下方的属性页配置窗口。",
    "Next, add": "接下来添加",
    "the included directory": "包含目录",
    ", first modify": "，先修改",
    ", select it and then click": "，选中后点击",
    "Edit": "编辑",
    "VC++ 目录 -> 包含目录-> 编辑": "VC++ 目录 -> 包含目录 -> 编辑",
    "Click the folder flag to create a new folder, and then select the directory.": "点击文件夹图标新建行，然后选择目录。",
    "Add three variables as shown in the figure below in turn (that is, the build folder under the previously unzipped opencv path), and click OK.": "依次添加下图所示三个变量（即此前解压的 OpenCV 路径下的 build 文件夹），然后点击确定。",
    "Next, repeat this process, and add the following variables to the Library Directory (that is, lib under the previously unzipped opencv path and the number of running bits), and click OK. VC + + Directory > Library Directory > Edit (VC++ 目录 -> 库目录 -> 编辑)": "接下来重复上述过程，将以下变量添加到库目录（即此前解压的 OpenCV 路径下的 lib 及运行位数目录），然后点击确定。VC++ 目录 > 库目录 > 编辑（VC++ 目录 -> 库目录 -> 编辑）",
    "Next, add dependencies(依赖项)，and modify additional dependencies(附加依赖项)，The platform still selects x64 and adds a variable (manually input or paste)": "接下来添加依赖项，并修改附加依赖项。平台仍选择 x64，并添加一个变量（手动输入或粘贴）",
    "Click OK.": "点击确定。",
    "链接器 -> 输入 -> 附加依赖项": "链接器 -> 输入 -> 附加依赖项",
    "Manual input:": "手动输入：",
    "Tips:": "提示：",
    "341 corresponds to opencv3.4.1. If the installed version of OpenCV is not 3.4.1, please go to the internet to find your own version or accord to the installation file opencv-3.4.1-vc14_ vc15. exe (openCV – the version) to modify.": "341 对应 opencv3.4.1。若安装的 OpenCV 版本不是 3.4.1，请根据版本自行查找或依据安装文件名中的版本号进行修改。",
    "D after version represents debug mode. If it is the release mode, D should be removed. Choose debug mode or release mode according to personal situation.": "版本后的 D 表示 debug 模式。若为 release 模式，应去掉 D。请根据个人情况选择 debug 或 release 模式。",
    "So far, opencv3.4.1 and vs2017 development environment have been configured successfully. Finally, create a new project to test whether the configuration is successful. Right click the source file,": "至此，opencv3.4.1 与 vs2017 开发环境已配置完成。最后新建一个项目测试配置是否成功。右键源文件，",
    "add > new item": "添加 > 新建项",
    "Enter the following code to test!": "输入以下代码进行测试！",
    "Reference:": "参考：",

    "The following code is based on Matlab 2018b.": "以下代码基于 Matlab 2018b。",
    "With the popularity of python, it has become a trend to use Python for remote sensing image processing. There are many excellent libraries under python, which make it easy for researchers to start. Next, the author gives a brief introduction to GDAL library which is often used in Python reading of remote sensing image, so as to help beginners get started quickly.": "随着 Python 的普及，使用 Python 处理遥感图像已成为趋势。Python 生态中有许多优秀库，便于研究人员快速入门。下面简要介绍 Python 读取遥感图像时常用的 GDAL 库，以帮助初学者快速上手。",
    "PS :": "附注：",
    "The following code is written with python 2.7, which is similar to Python 3.x.": "以下代码使用 Python 2.7 编写，与 Python 3.x 较为相似。",
    "1. Using GDAL library to read JPG format image": "1. 使用 GDAL 库读取 JPG 格式图像",
    "The specific code is as follows：": "具体代码如下：",
    "The operation results is as follows：": "运行结果如下：",
    "2. Using the GDAL library to read remote sensing image file": "2. 使用 GDAL 库读取遥感图像文件",
    "3.Using Matplotlib to display remote sensing image": "3. 使用 Matplotlib 显示遥感图像",
    "4. Various function descriptions in GDAL Library": "4. GDAL 库中常用函数说明",
    "The image description here is the path name of the image. Different datasets may have different descriptions.": "此处图像描述即为图像路径名。不同数据集的描述可能不同。",
    "These two functions are very important. They read the image data directly.": "这两个函数非常重要，可直接读取图像数据。",
    "It can be seen that after reading the image data in matrix format, six three row and three column matrices will be output, each matrix represents a band, so we can read out the data in the image that is located at 1,1, width with 3 and height with3.": "可以看到，以矩阵形式读取图像数据后，将输出六个三行三列的矩阵，每个矩阵代表一个波段，因此可读取图像中位于 1,1、宽 3、高 3 的数据。",
    "eg.5. The display precision of matrix": "例5. 矩阵显示精度",
    "It can be seen that the output (b4-b3) / (B4 + B3) final results are all 0, while the values in B1, B2, etc. are integer type, so they are also integer type when running division. Therefore, the following print output value is 0.": "可以看到，输出 (b4-b3)/(b4+b3) 的结果均为 0，而 B1、B2 等数值为整型，因此相除后仍为整型，故打印输出值为 0。",
    "The solution to this situation is: write": "解决该问题的方法是：写入",
    "at the beginning of the file. After adding the above sentence, let’s look at the running results:": "在文件开头。添加上述语句后，再看运行结果：",
    "You can see that the decimal places are displayed, and the results are shown as follows:": "可以看到小数位已正常显示，结果如下：",
    "As can be seen from the above figure, since the numbers after NDVI are all between 0 and 1, it is obvious that the image difference is large when it is used for image display.": "从上图可以看出，由于 NDVI 数值均位于 0 到 1 之间，用于图像显示时差异明显。",

    "Drawing Normal Distribution Curve and its Confidence Interval with MATLAB": "使用 MATLAB 绘制正态分布曲线及其置信区间",
    "Using Matlab can also draw a beautiful confidence interval and normal distribution Curve curve. Here is the specific code.": "使用 Matlab 也可以绘制美观的置信区间与正态分布曲线。具体代码如下。",
    "It's worth noting that the following code is based on Matlab 2018b.": "需要注意的是，以下代码基于 Matlab 2018b。",
    "If you use this program to draw a normal distribution curve, please cite the following paper.": "如果使用该程序绘制正态分布曲线，请引用以下论文。",

    "Page Not Found": "页面未找到",
    "Error 404": "错误 404",
    "The page you requested does not exist or has been moved.": "您请求的页面不存在或已被移动。",
    "Back to Home": "返回首页",
    "Browse Resources": "浏览资源"
  };

  var ATTR_DICT = {
    "Interactive map showing No. 19 Taiji Road, Handan Economic and Technological Development Zone, Hebei Province, China": "显示中国河北省邯郸经济技术开发区太极路19号的交互式地图",
    "Click the marker for the full address": "点击标记查看完整地址"
  };

  var TITLE_DICT = {
    "Zengfu Hou | Academic Homepage": "侯增福 | 学术主页",
    "About | Zengfu Hou": "关于 | 侯增福",
    "Resources | Zengfu Hou": "资源 | 侯增福",
    "Contact | Zengfu Hou": "联系 | 侯增福",
    "OpenCV 3.4.1 & Visual Studio 2017 Installation | Zengfu Hou": "OpenCV 3.4.1 与 Visual Studio 2017 安装教程 | 侯增福",
    "Matlab HDR File Generation for Remote Sensing Images | Zengfu Hou": "遥感图像 HDR 文件的 Matlab 自动生成 | 侯增福",
    "Reading Remote Sensing Images with GDAL in Python | Zengfu Hou": "使用 Python GDAL 读取遥感图像 | 侯增福",
    "Normal Distribution Curve & Confidence Interval with MATLAB | Zengfu Hou": "MATLAB 正态分布曲线与置信区间 | 侯增福",
    "Page Not Found | Zengfu Hou": "页面未找到 | 侯增福"
  };

  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function depth(el) {
    var d = 0;
    while (el.parentElement) { d += 1; el = el.parentElement; }
    return d;
  }

  function shouldSkip(el) {
    if (el.id === "i18nToggle") return true;
    if (el.matches("script, style, noscript, svg, pre, code")) return true;
    if (el.closest(".pub-title, .pub-authors, pre, code")) return true;
    return false;
  }

  function injectUI() {
    if (document.getElementById("i18nToggle")) return document.getElementById("i18nToggle");
    var style = document.createElement("style");
    style.textContent = "#i18nToggle{margin-left:.8rem;padding:.22rem .58rem;border:1px solid var(--line);border-radius:4px;background:transparent;color:var(--muted);font-size:.78rem;line-height:1.4;cursor:pointer;transition:border-color .2s,color .2s}#i18nToggle:hover{border-color:var(--accent);color:var(--accent)}@media(max-width:760px){#i18nToggle{margin-left:.4rem;padding:.18rem .45rem;font-size:.74rem}}";
    document.head.appendChild(style);

    var btn = document.createElement("button");
    btn.id = "i18nToggle";
    btn.type = "button";
    btn.textContent = currentLang === "zh" ? "EN" : "中文";
    btn.title = currentLang === "zh" ? "Switch to English" : "切换到中文";
    var nav = document.querySelector(".topbar .nav");
    if (!nav) return null;
    nav.appendChild(btn);
    btn.addEventListener("click", function () {
      setLang(currentLang === "zh" ? "en" : "zh");
    });
    return btn;
  }

  var originalTitle = document.title;
  var descMeta = document.querySelector('meta[name="description"]');
  var originalDesc = descMeta ? descMeta.getAttribute("content") : "";

  function translateTextNodes() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    var queue = [];
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || shouldSkip(parent)) continue;
      if (parent.closest("[data-i18n-applied]")) continue;
      var key = norm(node.nodeValue);
      if (!Object.prototype.hasOwnProperty.call(DICT, key)) continue;
      queue.push({ node: node, value: DICT[key] });
    }
    queue.forEach(function (item) {
      var original = item.node.nodeValue;
      if (item.node.__i18nOriginalText === undefined) item.node.__i18nOriginalText = original;
      var leading = (original.match(/^\s*/) || [""])[0];
      var trailing = (original.match(/\s*$/) || [""])[0];
      item.node.nodeValue = leading + item.value + trailing;
    });
  }

  function translateDom() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll("body *"));
    nodes.sort(function (a, b) { return depth(b) - depth(a); });
    nodes.forEach(function (el) {
      if (shouldSkip(el)) return;
      if (el.querySelector("[data-i18n-applied]")) return;
      var key = norm(el.textContent);
      if (Object.prototype.hasOwnProperty.call(DICT, key)) {
        if (!el.__i18nOriginalHtml) el.__i18nOriginalHtml = el.innerHTML;
        el.innerHTML = DICT[key];
        el.setAttribute("data-i18n-applied", "");
      }
    });
    translateTextNodes();
    document.querySelectorAll("body *").forEach(function (el) {
      ["title", "aria-label", "alt"].forEach(function (attr) {
        var val = el.getAttribute(attr);
        if (!val || !Object.prototype.hasOwnProperty.call(ATTR_DICT, val)) return;
        if (!el.__i18nAttrs) el.__i18nAttrs = {};
        if (!Object.prototype.hasOwnProperty.call(el.__i18nAttrs, attr)) el.__i18nAttrs[attr] = val;
        el.setAttribute(attr, ATTR_DICT[val]);
      });
    });
  }

  function restoreDom() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    var restore = [];
    while ((node = walker.nextNode())) {
      if (node.__i18nOriginalText !== undefined) restore.push(node);
    }
    restore.forEach(function (n) { n.nodeValue = n.__i18nOriginalText; delete n.__i18nOriginalText; });
    document.querySelectorAll("[data-i18n-applied]").forEach(function (el) {
      if (el.__i18nOriginalHtml !== undefined) el.innerHTML = el.__i18nOriginalHtml;
      el.removeAttribute("data-i18n-applied");
    });
    document.querySelectorAll("body *").forEach(function (el) {
      if (!el.__i18nAttrs) return;
      Object.keys(el.__i18nAttrs).forEach(function (attr) {
        el.setAttribute(attr, el.__i18nAttrs[attr]);
      });
      el.__i18nAttrs = null;
    });
  }

  function setLang(lang) {
    currentLang = lang;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    var btn = injectUI();
    if (btn) {
      btn.textContent = lang === "zh" ? "EN" : "中文";
      btn.title = lang === "zh" ? "Switch to English" : "切换到中文";
    }
    if (lang === "zh") {
      document.documentElement.setAttribute("lang", "zh-CN");
      document.title = TITLE_DICT[originalTitle] || originalTitle;
      if (descMeta && originalDesc) descMeta.setAttribute("content", DICT[originalDesc] || originalDesc);
      translateDom();
    } else {
      document.documentElement.setAttribute("lang", "en");
      document.title = originalTitle;
      if (descMeta && originalDesc) descMeta.setAttribute("content", originalDesc);
      restoreDom();
    }
  }

  try { currentLang = localStorage.getItem(KEY) === "zh" ? "zh" : "en"; } catch (e) {}
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setLang(currentLang); });
  } else {
    setLang(currentLang);
  }
})();
