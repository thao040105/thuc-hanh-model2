-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 20, 2026 at 01:52 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `gift_management`
--

-- --------------------------------------------------------

--
-- Table structure for table `gift_sets`
--

CREATE TABLE `gift_sets` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `gift_sets`
--

INSERT INTO `gift_sets` (`id`, `name`, `description`, `price`) VALUES
(1, 'Set Quà Tết Đoàn Viên', 'Gồm trà bửu lộc, bánh trung thu handmade và hạt điều cao cấp.', 550000),
(2, 'Set Quà Valentine Ngọt Ngào', 'Hộp socola trái tim, gấu bông nhỏ và nến thơm tinh dầu.', 350000),
(3, 'Set Quà Sinh Nhật Basic', 'Ly sứ in hình theo yêu cầu, sổ tay vintage và bút ký.', 250000),
(4, 'Set Quà Spa Thư Giãn', 'Muối tắm thảo dược, tinh dầu sả chanh và khăn lông cừu.', 420000),
(5, 'Set Quà Coffee Lover', 'Cà phê rang xay nguyên chất, phin nhôm mạ vàng và đường phèn.', 320000),
(6, 'Set Quà Office Pro', 'Bình giữ nhiệt inox 304, lót chuột da và lịch để bàn.', 480000),
(7, 'Set Quà Tân Gia Như Ý', 'Bộ tinh dầu khuếch tán, tượng mèo thần tài và trà thảo mộc.', 650000),
(8, 'Set Quà Chăm Sóc Bé Yêu', 'Set quần áo cotton organic, khăn tắm sợi tre và núm vú giả.', 380000),
(9, 'Set Quà Trà Đạo Cao Cấp', 'Trà Ô Long đặc sản, ấm trà tử sa và dụng cụ pha trà.', 850000),
(10, 'Set Quà Flower & Wine', 'Rượu vang đỏ Chile kèm hộp hoa sáp thơm lãng mạn.', 950000);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `gift_sets`
--
ALTER TABLE `gift_sets`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `gift_sets`
--
ALTER TABLE `gift_sets`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
