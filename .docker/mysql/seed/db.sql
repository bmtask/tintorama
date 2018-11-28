-- phpMyAdmin SQL Dump
-- version 4.8.3
-- https://www.phpmyadmin.net/
--
-- Servidor: db
-- Tiempo de generación: 30-10-2018 a las 15:44:01
-- Versión del servidor: 5.7.23
-- Versión de PHP: 7.2.8

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `metabase`
--
CREATE DATABASE IF NOT EXISTS `metabase` DEFAULT CHARACTER SET latin1 COLLATE latin1_swedish_ci;
USE `metabase`;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `activity`
--

CREATE TABLE `activity` (
  `id` int(11) NOT NULL,
  `topic` varchar(32) NOT NULL,
  `timestamp` datetime NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `model` varchar(16) DEFAULT NULL,
  `model_id` int(11) DEFAULT NULL,
  `database_id` int(11) DEFAULT NULL,
  `table_id` int(11) DEFAULT NULL,
  `custom_id` varchar(48) DEFAULT NULL,
  `details` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `activity`
--

INSERT INTO `activity` (`id`, `topic`, `timestamp`, `user_id`, `model`, `model_id`, `database_id`, `table_id`, `custom_id`, `details`) VALUES
(1, 'install', '2018-10-24 03:39:44', NULL, 'install', NULL, NULL, NULL, NULL, '{}'),
(2, 'user-joined', '2018-10-24 04:20:24', 1, 'user', 1, NULL, NULL, NULL, '{}'),
(3, 'card-create', '2018-10-24 04:56:44', 1, 'card', 1, 2, 5, NULL, '{\"name\":\"Llamadas, Contar, Agrupado porDelito\",\"description\":null}'),
(4, 'card-create', '2018-10-24 04:57:59', 1, 'card', 2, 2, 5, NULL, '{\"name\":\"Llamadas, Contar\",\"description\":null}'),
(5, 'dashboard-create', '2018-10-24 05:00:24', 1, 'dashboard', 1, NULL, NULL, NULL, '{\"description\":null,\"name\":\"Tablero\"}'),
(6, 'dashboard-add-cards', '2018-10-24 05:01:11', 1, 'dashboard', 1, NULL, NULL, NULL, '{\"description\":null,\"name\":\"Tablero\",\"dashcards\":[{\"name\":\"Llamadas, Contar, Agrupado porDelito\",\"description\":null,\"id\":1,\"card_id\":1}]}'),
(7, 'card-create', '2018-10-24 05:01:54', 1, 'card', 3, 2, 5, NULL, '{\"name\":\"pie numero delitos\",\"description\":null}'),
(8, 'dashboard-add-cards', '2018-10-24 05:02:17', 1, 'dashboard', 1, NULL, NULL, NULL, '{\"description\":null,\"name\":\"Tablero\",\"dashcards\":[{\"name\":\"pie numero delitos\",\"description\":null,\"id\":2,\"card_id\":3}]}'),
(9, 'card-create', '2018-10-25 18:42:45', 1, 'card', 4, 2, 5, NULL, '{\"name\":\"Mapa calor, cantidad delitos\",\"description\":null}'),
(10, 'dashboard-create', '2018-10-25 18:42:54', 1, 'dashboard', 2, NULL, NULL, NULL, '{\"description\":null,\"name\":\"Mapas\"}'),
(11, 'dashboard-add-cards', '2018-10-25 18:43:10', 1, 'dashboard', 2, NULL, NULL, NULL, '{\"description\":null,\"name\":\"Mapas\",\"dashcards\":[{\"name\":\"Mapa calor, cantidad delitos\",\"description\":null,\"id\":3,\"card_id\":4}]}');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `card_label`
--

CREATE TABLE `card_label` (
  `id` int(11) NOT NULL,
  `card_id` int(11) NOT NULL,
  `label_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `collection`
--

CREATE TABLE `collection` (
  `id` int(11) NOT NULL,
  `name` text NOT NULL COMMENT 'The user-facing name of this Collection.',
  `description` text COMMENT 'Optional description for this Collection.',
  `color` char(7) NOT NULL COMMENT 'Seven-character hex color for this Collection, including the preceding hash sign.',
  `archived` bit(1) NOT NULL DEFAULT b'0' COMMENT 'Whether this Collection has been archived and should be hidden from users.',
  `location` varchar(254) NOT NULL DEFAULT '/' COMMENT 'Directory-structure path of ancestor Collections. e.g. "/1/2/" means our Parent is Collection 2, and their parent is Collection 1.',
  `personal_owner_id` int(11) DEFAULT NULL COMMENT 'If set, this Collection is a personal Collection, for exclusive use of the User with this ID.',
  `slug` varchar(254) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Collections are an optional way to organize Cards and handle permissions for them.';

--
-- Volcado de datos para la tabla `collection`
--

INSERT INTO `collection` (`id`, `name`, `description`, `color`, `archived`, `location`, `personal_owner_id`, `slug`) VALUES
(1, 'Colección Personal de admin admin', NULL, '#31698A', b'0', '/', 1, 'coleccion_personal_de_admin_admin');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `collection_revision`
--

CREATE TABLE `collection_revision` (
  `id` int(11) NOT NULL,
  `before` text NOT NULL COMMENT 'Serialized JSON of the collections graph before the changes.',
  `after` text NOT NULL COMMENT 'Serialized JSON of the collections graph after the changes.',
  `user_id` int(11) NOT NULL COMMENT 'The ID of the admin who made this set of changes.',
  `created_at` datetime NOT NULL COMMENT 'The timestamp of when these changes were made.',
  `remark` text COMMENT 'Optional remarks explaining why these changes were made.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used to keep track of changes made to collections.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `computation_job`
--

CREATE TABLE `computation_job` (
  `id` int(11) NOT NULL,
  `creator_id` int(11) DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `type` varchar(254) NOT NULL,
  `status` varchar(254) NOT NULL,
  `context` text,
  `ended_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Stores submitted async computation jobs.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `computation_job_result`
--

CREATE TABLE `computation_job_result` (
  `id` int(11) NOT NULL,
  `job_id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `permanence` varchar(254) NOT NULL,
  `payload` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Stores results of async computation jobs.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `core_session`
--

CREATE TABLE `core_session` (
  `id` varchar(254) NOT NULL,
  `user_id` int(11) NOT NULL,
  `created_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `core_session`
--

INSERT INTO `core_session` (`id`, `user_id`, `created_at`) VALUES
('814bfec0-d2f3-4fbe-8cb2-c9aa5bfe9f7a', 1, '2018-10-24 04:20:24');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `core_user`
--

CREATE TABLE `core_user` (
  `id` int(11) NOT NULL,
  `email` varchar(254) NOT NULL,
  `first_name` varchar(254) NOT NULL,
  `last_name` varchar(254) NOT NULL,
  `password` varchar(254) NOT NULL,
  `password_salt` varchar(254) NOT NULL DEFAULT 'default',
  `date_joined` datetime NOT NULL,
  `last_login` datetime DEFAULT NULL,
  `is_superuser` bit(1) NOT NULL,
  `is_active` bit(1) NOT NULL,
  `reset_token` varchar(254) DEFAULT NULL,
  `reset_triggered` bigint(20) DEFAULT NULL,
  `is_qbnewb` bit(1) NOT NULL DEFAULT b'1',
  `google_auth` bit(1) NOT NULL DEFAULT b'0',
  `ldap_auth` bit(1) NOT NULL DEFAULT b'0',
  `login_attributes` text COMMENT 'JSON serialized map with attributes used for row level permissions',
  `updated_at` datetime DEFAULT NULL COMMENT 'When was this User last updated?'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `core_user`
--

INSERT INTO `core_user` (`id`, `email`, `first_name`, `last_name`, `password`, `password_salt`, `date_joined`, `last_login`, `is_superuser`, `is_active`, `reset_token`, `reset_triggered`, `is_qbnewb`, `google_auth`, `ldap_auth`, `login_attributes`, `updated_at`) VALUES
(1, 'admin@admin.com', 'admin', 'admin', '$2a$10$s66/LjAQVE8wLL9/x6yniOOY/ifIUeulLli8eGlj43x/vIExFnXGe', '96a8cdc5-f241-4eb9-8b1f-f8887ea8188a', '2018-10-24 04:20:24', '2018-10-24 04:20:24', b'1', b'1', NULL, NULL, b'0', b'0', b'0', NULL, '2018-10-24 04:59:57');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `dashboardcard_series`
--

CREATE TABLE `dashboardcard_series` (
  `id` int(11) NOT NULL,
  `dashboardcard_id` int(11) NOT NULL,
  `card_id` int(11) NOT NULL,
  `position` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `dashboard_favorite`
--

CREATE TABLE `dashboard_favorite` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL COMMENT 'ID of the User who favorited the Dashboard.',
  `dashboard_id` int(11) NOT NULL COMMENT 'ID of the Dashboard favorited by the User.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Presence of a row here indicates a given User has favorited a given Dashboard.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `DATABASECHANGELOG`
--

CREATE TABLE `DATABASECHANGELOG` (
  `ID` varchar(255) NOT NULL,
  `AUTHOR` varchar(255) NOT NULL,
  `FILENAME` varchar(255) NOT NULL,
  `DATEEXECUTED` datetime NOT NULL,
  `ORDEREXECUTED` int(11) NOT NULL,
  `EXECTYPE` varchar(10) NOT NULL,
  `MD5SUM` varchar(35) DEFAULT NULL,
  `DESCRIPTION` varchar(255) DEFAULT NULL,
  `COMMENTS` varchar(255) DEFAULT NULL,
  `TAG` varchar(255) DEFAULT NULL,
  `LIQUIBASE` varchar(20) DEFAULT NULL,
  `CONTEXTS` varchar(255) DEFAULT NULL,
  `LABELS` varchar(255) DEFAULT NULL,
  `DEPLOYMENT_ID` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `DATABASECHANGELOG`
--

INSERT INTO `DATABASECHANGELOG` (`ID`, `AUTHOR`, `FILENAME`, `DATEEXECUTED`, `ORDEREXECUTED`, `EXECTYPE`, `MD5SUM`, `DESCRIPTION`, `COMMENTS`, `TAG`, `LIQUIBASE`, `CONTEXTS`, `LABELS`, `DEPLOYMENT_ID`) VALUES
('1', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:34', 1, 'EXECUTED', '8:29a8f482877466643f65adb20c6d2139', 'createTable tableName=core_organization; createTable tableName=core_user; createTable tableName=core_userorgperm; addUniqueConstraint constraintName=idx_unique_user_id_organization_id, tableName=core_userorgperm; createIndex indexName=idx_userorgp...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('2', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:34', 2, 'EXECUTED', '8:983477ec51adb1236dd9d76ebf604be9', 'createTable tableName=core_session', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('4', 'cammsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:34', 3, 'EXECUTED', '8:a8e7822a91ea122212d376f5c2d4158f', 'createTable tableName=setting', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('5', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 4, 'EXECUTED', '8:4f8653d16f4b102b3dff647277b6b988', 'addColumn tableName=core_organization', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('6', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 5, 'EXECUTED', '8:2d2f5d1756ecb81da7c09ccfb9b1565a', 'dropNotNullConstraint columnName=organization_id, tableName=metabase_database; dropForeignKeyConstraint baseTableName=metabase_database, constraintName=fk_database_ref_organization_id; dropNotNullConstraint columnName=organization_id, tableName=re...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('7', 'cammsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 6, 'EXECUTED', '8:c57c69fd78d804beb77d261066521f7f', 'addColumn tableName=metabase_field', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('8', 'tlrobinson', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 7, 'EXECUTED', '8:960ec59bbcb4c9f3fa8362eca9af4075', 'addColumn tableName=metabase_table; addColumn tableName=metabase_field', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('9', 'tlrobinson', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 8, 'EXECUTED', '8:d560283a190e3c60802eb04f5532a49d', 'addColumn tableName=metabase_table', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('10', 'cammsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 9, 'EXECUTED', '8:5297214d1788d964675d8c6336ac9b6d', 'createTable tableName=revision; createIndex indexName=idx_revision_model_model_id, tableName=revision', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('11', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 10, 'EXECUTED', '8:ca6561cab1eedbcf4dcb6d6e22cd46c6', 'sql', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('12', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 11, 'EXECUTED', '8:bedbea570e5dfc694b4cf5a8f6a4f445', 'addColumn tableName=report_card', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('13', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 12, 'EXECUTED', '8:0cbc15990a7e73c8cc1fa5961ec2ba97', 'createTable tableName=activity; createIndex indexName=idx_activity_timestamp, tableName=activity; createIndex indexName=idx_activity_user_id, tableName=activity; createIndex indexName=idx_activity_custom_id, tableName=activity', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('14', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 13, 'EXECUTED', '8:7dc558da864d98b79f8d13a427ca3858', 'createTable tableName=view_log; createIndex indexName=idx_view_log_user_id, tableName=view_log; createIndex indexName=idx_view_log_timestamp, tableName=view_log', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('15', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 14, 'EXECUTED', '8:505b91530103673a9be3382cd2db1070', 'addColumn tableName=revision', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('16', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 15, 'EXECUTED', '8:b81df46fe16c3e8659a81798b97a4793', 'dropNotNullConstraint columnName=last_login, tableName=core_user', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('17', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 16, 'EXECUTED', '8:051c23cd15359364b9895c1569c319e7', 'addColumn tableName=metabase_database; sql', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('18', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 17, 'EXECUTED', '8:62a0483dde183cfd18dd0a86e9354288', 'createTable tableName=data_migrations; createIndex indexName=idx_data_migrations_id, tableName=data_migrations', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('19', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 18, 'EXECUTED', '8:269b129dbfc39a6f9e0d3bc61c3c3b70', 'addColumn tableName=metabase_table', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('20', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 19, 'EXECUTED', '8:7ec10b2c7acbab0fc38043be575ff907', 'createTable tableName=pulse; createIndex indexName=idx_pulse_creator_id, tableName=pulse; createTable tableName=pulse_card; createIndex indexName=idx_pulse_card_pulse_id, tableName=pulse_card; createIndex indexName=idx_pulse_card_card_id, tableNam...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('21', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:35', 20, 'EXECUTED', '8:492a1b64ff9c792aa6ba97d091819261', 'createTable tableName=segment; createIndex indexName=idx_segment_creator_id, tableName=segment; createIndex indexName=idx_segment_table_id, tableName=segment', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('22', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 21, 'EXECUTED', '8:80bc8a62a90791a79adedcf1ac3c6f08', 'addColumn tableName=revision', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('23', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 22, 'EXECUTED', '8:b6f054835db2b2688a1be1de3707f9a9', 'modifyDataType columnName=rows, tableName=metabase_table', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('24', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 23, 'EXECUTED', '8:5e7354b3f92782d1151be0aa9d3fe625', 'createTable tableName=dependency; createIndex indexName=idx_dependency_model, tableName=dependency; createIndex indexName=idx_dependency_model_id, tableName=dependency; createIndex indexName=idx_dependency_dependent_on_model, tableName=dependency;...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('25', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 24, 'EXECUTED', '8:cea300a621393501d4534b0ff41eb91c', 'createTable tableName=metric; createIndex indexName=idx_metric_creator_id, tableName=metric; createIndex indexName=idx_metric_table_id, tableName=metric', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('26', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 25, 'EXECUTED', '8:ddef40b95c55cf4ac0e6a5161911a4cb', 'addColumn tableName=metabase_database; sql', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('27', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 26, 'EXECUTED', '8:017050df833b3b678d1b52b1a0f4de50', 'createTable tableName=dashboardcard_series; createIndex indexName=idx_dashboardcard_series_dashboardcard_id, tableName=dashboardcard_series; createIndex indexName=idx_dashboardcard_series_card_id, tableName=dashboardcard_series', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('28', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 27, 'EXECUTED', '8:428e4eb05e4e29141735adf9ae141a0b', 'addColumn tableName=core_user', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('29', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 28, 'EXECUTED', '8:8b02731cc34add3722c926dfd7376ae0', 'addColumn tableName=pulse_channel', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('30', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 29, 'EXECUTED', '8:2c3a50cef177cb90d47a9973cd5934e5', 'addColumn tableName=metabase_field; addNotNullConstraint columnName=visibility_type, tableName=metabase_field', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('31', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 30, 'EXECUTED', '8:30a33a82bab0bcbb2ccb6738d48e1421', 'addColumn tableName=metabase_field', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('32', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 31, 'EXECUTED', '8:40830260b92cedad8da273afd5eca678', 'createTable tableName=label; createIndex indexName=idx_label_slug, tableName=label; createTable tableName=card_label; addUniqueConstraint constraintName=unique_card_label_card_id_label_id, tableName=card_label; createIndex indexName=idx_card_label...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('32', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 32, 'EXECUTED', '8:ca6efc1c0a7aa82467d2c84421e812eb', 'createTable tableName=raw_table; createIndex indexName=idx_rawtable_database_id, tableName=raw_table; addUniqueConstraint constraintName=uniq_raw_table_db_schema_name, tableName=raw_table; createTable tableName=raw_column; createIndex indexName=id...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('34', 'tlrobinson', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 33, 'EXECUTED', '8:52b082600b05bbbc46bfe837d1f37a82', 'addColumn tableName=pulse_channel', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('35', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 34, 'EXECUTED', '8:91b72167fca724e6b6a94b64f886cf09', 'modifyDataType columnName=value, tableName=setting', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('36', 'agilliland', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 35, 'EXECUTED', '8:252e08892449dceb16c3d91337bd9573', 'addColumn tableName=report_dashboard; addNotNullConstraint columnName=parameters, tableName=report_dashboard; addColumn tableName=report_dashboardcard; addNotNullConstraint columnName=parameter_mappings, tableName=report_dashboardcard', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('37', 'tlrobinson', 'migrations/000_migrations.yaml', '2018-10-24 03:39:36', 36, 'EXECUTED', '8:07d959eff81777e5690e2920583cfe5f', 'addColumn tableName=query_queryexecution; addNotNullConstraint columnName=query_hash, tableName=query_queryexecution; createIndex indexName=idx_query_queryexecution_query_hash, tableName=query_queryexecution; createIndex indexName=idx_query_querye...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('38', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:37', 37, 'EXECUTED', '8:43604ab55179b50306eb39353e760b46', 'addColumn tableName=metabase_database; addColumn tableName=metabase_table; addColumn tableName=metabase_field; addColumn tableName=report_dashboard; addColumn tableName=metric; addColumn tableName=segment; addColumn tableName=metabase_database; ad...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('39', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:37', 38, 'EXECUTED', '8:334adc22af5ded71ff27759b7a556951', 'addColumn tableName=core_user', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('40', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:37', 39, 'EXECUTED', '8:231d66cf27fc4b4bc066172b435439b5', 'createTable tableName=permissions_group; createIndex indexName=idx_permissions_group_name, tableName=permissions_group; createTable tableName=permissions_group_membership; addUniqueConstraint constraintName=unique_permissions_group_membership_user...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('41', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:37', 40, 'EXECUTED', '8:fae0855adf2f702f1133e32fc98d02a5', 'dropColumn columnName=field_type, tableName=metabase_field; addDefaultValue columnName=active, tableName=metabase_field; addDefaultValue columnName=preview_display, tableName=metabase_field; addDefaultValue columnName=position, tableName=metabase_...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('42', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 41, 'EXECUTED', '8:e32b3a1624fa289a6ee1f3f0a2dac1f6', 'dropForeignKeyConstraint baseTableName=query_queryexecution, constraintName=fk_queryexecution_ref_query_id; dropColumn columnName=query_id, tableName=query_queryexecution; dropColumn columnName=is_staff, tableName=core_user; dropColumn columnName=...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('43', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 42, 'EXECUTED', '8:165e9384e46d6f9c0330784955363f70', 'createTable tableName=permissions_revision', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('44', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 43, 'EXECUTED', '8:2e356e8a1049286f1c78324828ee7867', 'dropColumn columnName=public_perms, tableName=report_card; dropColumn columnName=public_perms, tableName=report_dashboard; dropColumn columnName=public_perms, tableName=pulse', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('45', 'tlrobinson', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 44, 'EXECUTED', '8:421edd38ee0cb0983162f57193f81b0b', 'addColumn tableName=report_dashboardcard; addNotNullConstraint columnName=visualization_settings, tableName=report_dashboardcard', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('46', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 45, 'EXECUTED', '8:131df3cdd9a8c67b32c5988a3fb7fe3d', 'addNotNullConstraint columnName=row, tableName=report_dashboardcard; addNotNullConstraint columnName=col, tableName=report_dashboardcard; addDefaultValue columnName=row, tableName=report_dashboardcard; addDefaultValue columnName=col, tableName=rep...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('47', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 46, 'EXECUTED', '8:1d2474e49a27db344c250872df58a6ed', 'createTable tableName=collection; createIndex indexName=idx_collection_slug, tableName=collection; addColumn tableName=report_card; createIndex indexName=idx_card_collection_id, tableName=report_card', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('48', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 47, 'EXECUTED', '8:720ce9d4b9e6f0917aea035e9dc5d95d', 'createTable tableName=collection_revision', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('49', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 48, 'EXECUTED', '8:56dcab086b21de1df002561efeac8bb6', 'addColumn tableName=report_card; createIndex indexName=idx_card_public_uuid, tableName=report_card; addColumn tableName=report_dashboard; createIndex indexName=idx_dashboard_public_uuid, tableName=report_dashboard; dropNotNullConstraint columnName...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('50', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 49, 'EXECUTED', '8:388da4c48984aad647709514e4ba9204', 'addColumn tableName=report_card; addColumn tableName=report_dashboard', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('51', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:38', 50, 'EXECUTED', '8:8491a72bd30aac2565c97daf8b84e515', 'createTable tableName=query_execution; createIndex indexName=idx_query_execution_started_at, tableName=query_execution; createIndex indexName=idx_query_execution_query_hash_started_at, tableName=query_execution', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('52', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 51, 'EXECUTED', '8:329695cb161ceb86f6d9473819359351', 'createTable tableName=query_cache; createIndex indexName=idx_query_cache_updated_at, tableName=query_cache; addColumn tableName=report_card', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('53', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 52, 'EXECUTED', '8:78d015c5090c57cd6972eb435601d3d0', 'createTable tableName=query', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('54', 'tlrobinson', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 53, 'EXECUTED', '8:e410005b585f5eeb5f202076ff9468f7', 'addColumn tableName=pulse', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('55', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 54, 'EXECUTED', '8:87c4becde5fe208ba2c356128df86fba', 'addColumn tableName=report_dashboard; createTable tableName=dashboard_favorite; addUniqueConstraint constraintName=unique_dashboard_favorite_user_id_dashboard_id, tableName=dashboard_favorite; createIndex indexName=idx_dashboard_favorite_user_id, ...', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('56', 'wwwiiilll', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 55, 'EXECUTED', '8:9f46051abaee599e2838733512a32ad0', 'addColumn tableName=core_user', 'Added 0.25.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('57', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 56, 'EXECUTED', '8:aab81d477e2d19a9ab18c58b78c9af88', 'addColumn tableName=report_card', 'Added 0.25.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('58', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 57, 'EXECUTED', '8:3554219ca39e0fd682d0fba57531e917', 'createTable tableName=dimension; addUniqueConstraint constraintName=unique_dimension_field_id_name, tableName=dimension; createIndex indexName=idx_dimension_field_id, tableName=dimension', 'Added 0.25.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('59', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 58, 'EXECUTED', '8:5b6ce52371e0e9eee88e6d766225a94b', 'addColumn tableName=metabase_field', 'Added 0.26.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('60', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 59, 'EXECUTED', '8:4f997b2cd3309882e900493892381f38', 'addColumn tableName=metabase_database', 'Added 0.26.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('61', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 60, 'EXECUTED', '8:7dded6fd5bf74d79b9a0b62511981272', 'addColumn tableName=metabase_field', 'Added 0.26.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('62', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 61, 'EXECUTED', '8:cb32e6eaa1a2140703def2730f81fef2', 'addColumn tableName=metabase_database', 'Added 0.26.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('63', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 62, 'EXECUTED', '8:226f73b9f6617495892d281b0f8303db', 'addColumn tableName=metabase_database', 'Added 0.26.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('64', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 63, 'EXECUTED', '8:4dcc8ffd836b56756f494d5dfce07b50', 'dropForeignKeyConstraint baseTableName=raw_table, constraintName=fk_rawtable_ref_database', 'Added 0.26.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('66', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 64, 'EXECUTED', '8:e77d66af8e3b83d46c5a0064a75a1aac', 'sql; sql', 'Added 0.26.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('67', 'attekei', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 65, 'EXECUTED', '8:59dfc37744fc362e0e312488fbc9a69b', 'createTable tableName=computation_job; createTable tableName=computation_job_result', 'Added 0.27.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('68', 'sbelak', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 66, 'EXECUTED', '8:ca201aeb20c1719a46c6bcc3fc95c81d', 'addColumn tableName=computation_job', 'Added 0.27.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('69', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 67, 'EXECUTED', '8:97b7768436b9e8d695bae984020d754c', 'addColumn tableName=pulse; dropNotNullConstraint columnName=name, tableName=pulse', 'Added 0.27.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('70', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 68, 'EXECUTED', '8:4e4eff7abb983b1127a32ba8107e7fb8', 'addColumn tableName=metabase_field; addNotNullConstraint columnName=database_type, tableName=metabase_field', 'Added 0.28.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('71', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 69, 'EXECUTED', '8:755e5c3dd8a55793f29b2c95cb79c211', 'dropNotNullConstraint columnName=card_id, tableName=report_dashboardcard', 'Added 0.28.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('72', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 70, 'EXECUTED', '8:ed16046dfa04c139f48e9068eb4faee4', 'addColumn tableName=pulse_card', 'Added 0.28.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('73', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 71, 'EXECUTED', '8:3c0f03d18ff78a0bcc9915e1d9c518d6', 'addColumn tableName=metabase_database', 'Added 0.29.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('74', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 72, 'EXECUTED', '8:16726d6560851325930c25caf3c8ab96', 'addColumn tableName=metabase_field', 'Added 0.29.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('75', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 73, 'EXECUTED', '8:6072cabfe8188872d8e3da9a675f88c1', 'addColumn tableName=report_card', 'Added 0.28.2', NULL, '3.6.2', NULL, NULL, '0352283370'),
('76', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 74, 'EXECUTED', '8:9b7190c9171ccca72617d508875c3c82', 'addColumn tableName=metabase_table', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('77', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:39', 75, 'EXECUTED', '8:07f0a6cd8dbbd9b89be0bd7378f7bdc8', 'addColumn tableName=core_user', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('79', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:40', 76, 'EXECUTED', '8:3f31cb67f9cdf7754ca95cade22d87a2', 'addColumn tableName=report_dashboard; createIndex indexName=idx_dashboard_collection_id, tableName=report_dashboard; addColumn tableName=pulse; createIndex indexName=idx_pulse_collection_id, tableName=pulse', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('80', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:40', 77, 'EXECUTED', '8:199d0ce28955117819ca15bcc29323e5', 'addColumn tableName=collection; createIndex indexName=idx_collection_location, tableName=collection', '', NULL, '3.6.2', NULL, NULL, '0352283370'),
('81', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:40', 78, 'EXECUTED', '8:3a6dc22403660529194d004ca7f7ad39', 'addColumn tableName=report_dashboard; addColumn tableName=report_card; addColumn tableName=pulse', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('82', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:40', 79, 'EXECUTED', '8:ac4b94df8c648f88cfff661284d6392d', 'addColumn tableName=core_user; sql', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('84', 'senior', 'migrations/000_migrations.yaml', '2018-10-24 03:39:40', 80, 'EXECUTED', '8:58afc10c3e283a8050ea471aac447a97', 'renameColumn newColumnName=archived, oldColumnName=is_active, tableName=metric; addDefaultValue columnName=archived, tableName=metric; renameColumn newColumnName=archived, oldColumnName=is_active, tableName=segment; addDefaultValue columnName=arch...', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('85', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:40', 81, 'EXECUTED', '8:9b4c9878a5018452dd63eb6d7c17f415', 'addColumn tableName=collection; createIndex indexName=idx_collection_personal_owner_id, tableName=collection; addColumn tableName=collection; sql; addNotNullConstraint columnName=_slug, tableName=collection; dropColumn columnName=slug, tableName=c...', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('86', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:40', 82, 'EXECUTED', '8:50c75bb29f479e0b3fb782d89f7d6717', 'sql', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('87', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:40', 83, 'EXECUTED', '8:0eccf19a93cb0ba4017aafd1d308c097', 'dropTable tableName=raw_column; dropTable tableName=raw_table', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('89', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:41', 84, 'EXECUTED', '8:ab526907b26b1bb43ac9f9548043f2a7', 'createTable tableName=QRTZ_JOB_DETAILS; addPrimaryKey constraintName=PK_QRTZ_JOB_DETAILS, tableName=QRTZ_JOB_DETAILS; createTable tableName=QRTZ_TRIGGERS; addPrimaryKey constraintName=PK_QRTZ_TRIGGERS, tableName=QRTZ_TRIGGERS; addForeignKeyConstra...', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370'),
('91', 'camsaul', 'migrations/000_migrations.yaml', '2018-10-24 03:39:41', 85, 'EXECUTED', '8:9b8831e1e409f08e874c4ece043d0340', 'dropColumn columnName=raw_table_id, tableName=metabase_table; dropColumn columnName=raw_column_id, tableName=metabase_field', 'Added 0.30.0', NULL, '3.6.2', NULL, NULL, '0352283370');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `DATABASECHANGELOGLOCK`
--

CREATE TABLE `DATABASECHANGELOGLOCK` (
  `ID` int(11) NOT NULL,
  `LOCKED` bit(1) NOT NULL,
  `LOCKGRANTED` datetime DEFAULT NULL,
  `LOCKEDBY` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `DATABASECHANGELOGLOCK`
--

INSERT INTO `DATABASECHANGELOGLOCK` (`ID`, `LOCKED`, `LOCKGRANTED`, `LOCKEDBY`) VALUES
(1, b'0', NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `data_migrations`
--

CREATE TABLE `data_migrations` (
  `id` varchar(254) NOT NULL,
  `timestamp` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `data_migrations`
--

INSERT INTO `data_migrations` (`id`, `timestamp`) VALUES
('add-admin-group-root-entry', '2018-10-24 03:39:42'),
('add-databases-to-magic-permissions-groups', '2018-10-24 03:39:42'),
('add-legacy-sql-directive-to-bigquery-sql-cards', '2018-10-24 03:39:43'),
('add-migrated-collections', '2018-10-24 03:39:43'),
('add-users-to-default-permissions-groups', '2018-10-24 03:39:42'),
('clear-ldap-user-local-passwords', '2018-10-24 03:39:43'),
('copy-site-url-setting-and-remove-trailing-slashes', '2018-10-24 03:39:43'),
('drop-old-query-execution-table', '2018-10-24 03:39:43'),
('ensure-protocol-specified-in-site-url', '2018-10-24 03:39:43'),
('fix-invalid-field-types', '2018-10-24 03:39:43'),
('mark-category-fields-as-list', '2018-10-24 03:39:43'),
('migrate-field-types', '2018-10-24 03:39:43'),
('migrate-humanization-setting', '2018-10-24 03:39:43'),
('migrate-query-executions', '2018-10-24 03:39:43'),
('populate-card-database-id', '2018-10-24 03:39:43');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `dependency`
--

CREATE TABLE `dependency` (
  `id` int(11) NOT NULL,
  `model` varchar(32) NOT NULL,
  `model_id` int(11) NOT NULL,
  `dependent_on_model` varchar(32) NOT NULL,
  `dependent_on_id` int(11) NOT NULL,
  `created_at` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `dimension`
--

CREATE TABLE `dimension` (
  `id` int(11) NOT NULL,
  `field_id` int(11) NOT NULL COMMENT 'ID of the field this dimension row applies to',
  `name` varchar(254) NOT NULL COMMENT 'Short description used as the display name of this new column',
  `type` varchar(254) NOT NULL COMMENT 'Either internal for a user defined remapping or external for a foreign key based remapping',
  `human_readable_field_id` int(11) DEFAULT NULL COMMENT 'Only used with external type remappings. Indicates which field on the FK related table to use for display',
  `created_at` datetime NOT NULL COMMENT 'The timestamp of when the dimension was created.',
  `updated_at` datetime NOT NULL COMMENT 'The timestamp of when these dimension was last updated.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Stores references to alternate views of existing fields, such as remapping an integer to a description, like an enum';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `label`
--

CREATE TABLE `label` (
  `id` int(11) NOT NULL,
  `name` varchar(254) NOT NULL,
  `slug` varchar(254) NOT NULL,
  `icon` varchar(128) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metabase_database`
--

CREATE TABLE `metabase_database` (
  `id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `name` varchar(254) NOT NULL,
  `description` text,
  `details` text,
  `engine` varchar(254) NOT NULL,
  `is_sample` bit(1) NOT NULL DEFAULT b'0',
  `is_full_sync` bit(1) NOT NULL DEFAULT b'1',
  `points_of_interest` text,
  `caveats` text,
  `metadata_sync_schedule` varchar(254) NOT NULL DEFAULT '0 50 * * * ? *' COMMENT 'The cron schedule string for when this database should undergo the metadata sync process (and analysis for new fields).',
  `cache_field_values_schedule` varchar(254) NOT NULL DEFAULT '0 50 0 * * ? *' COMMENT 'The cron schedule string for when FieldValues for eligible Fields should be updated.',
  `timezone` varchar(254) DEFAULT NULL COMMENT 'Timezone identifier for the database, set by the sync process',
  `is_on_demand` bit(1) NOT NULL DEFAULT b'0' COMMENT 'Whether we should do On-Demand caching of FieldValues for this DB. This means FieldValues are updated when their Field is used in a Dashboard or Card param.',
  `options` text COMMENT 'Serialized JSON containing various options like QB behavior.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `metabase_database`
--

INSERT INTO `metabase_database` (`id`, `created_at`, `updated_at`, `name`, `description`, `details`, `engine`, `is_sample`, `is_full_sync`, `points_of_interest`, `caveats`, `metadata_sync_schedule`, `cache_field_values_schedule`, `timezone`, `is_on_demand`, `options`) VALUES
(1, '2018-10-24 03:39:44', '2018-10-29 22:26:50', 'Sample Dataset', NULL, '{\"db\":\"zip:/app/metabase.jar!/sample-dataset.db;USER=GUEST;PASSWORD=guest\"}', 'h2', b'1', b'1', NULL, NULL, '0 50 * * * ? *', '0 50 0 * * ? *', 'UTC', b'0', NULL),
(2, '2018-10-24 04:20:24', '2018-10-24 04:20:24', 'CSV_DB', NULL, '{\"host\":\"db\",\"port\":3306,\"dbname\":\"CSV_DB\",\"user\":\"root\",\"password\":\"prisma\",\"tunnel-port\":22,\"ssl\":true}', 'mysql', b'0', b'1', NULL, NULL, '0 50 * * * ? *', '0 50 0 * * ? *', 'UTC', b'0', NULL),
(3, '2018-10-29 22:30:32', '2018-10-29 22:30:33', 'polizas', NULL, '{\"host\":\"db\",\"port\":3306,\"dbname\":\"carlos\",\"user\":\"root\",\"password\":\"prisma\",\"tunnel-port\":22}', 'mysql', b'0', b'1', NULL, NULL, '0 50 * * * ? *', '0 50 0 * * ? *', 'UTC', b'0', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metabase_field`
--

CREATE TABLE `metabase_field` (
  `id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `name` varchar(254) NOT NULL,
  `base_type` varchar(255) NOT NULL,
  `special_type` varchar(255) DEFAULT NULL,
  `active` bit(1) NOT NULL DEFAULT b'1',
  `description` text,
  `preview_display` bit(1) NOT NULL DEFAULT b'1',
  `position` int(11) NOT NULL DEFAULT '0',
  `table_id` int(11) NOT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `display_name` varchar(254) DEFAULT NULL,
  `visibility_type` varchar(32) NOT NULL DEFAULT 'normal',
  `fk_target_field_id` int(11) DEFAULT NULL,
  `last_analyzed` datetime DEFAULT NULL,
  `points_of_interest` text,
  `caveats` text,
  `fingerprint` text COMMENT 'Serialized JSON containing non-identifying information about this Field, such as min, max, and percent JSON. Used for classification.',
  `fingerprint_version` int(11) NOT NULL DEFAULT '0' COMMENT 'The version of the fingerprint for this Field. Used so we can keep track of which Fields need to be analyzed again when new things are added to fingerprints.',
  `database_type` varchar(255) NOT NULL,
  `has_field_values` text COMMENT 'Whether we have FieldValues ("list"), should ad-hoc search ("search"), disable entirely ("none"), or infer dynamically (null)"'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `metabase_field`
--

INSERT INTO `metabase_field` (`id`, `created_at`, `updated_at`, `name`, `base_type`, `special_type`, `active`, `description`, `preview_display`, `position`, `table_id`, `parent_id`, `display_name`, `visibility_type`, `fk_target_field_id`, `last_analyzed`, `points_of_interest`, `caveats`, `fingerprint`, `fingerprint_version`, `database_type`, `has_field_values`) VALUES
(1, '2018-10-24 03:39:46', '2018-10-24 03:39:51', 'EAN', 'type/Text', NULL, b'1', 'The international article number. A 13 digit number uniquely identifying the product.', b'1', 0, 1, NULL, 'Ean', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":200},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":13.0}}}', 3, 'CHAR', NULL),
(2, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'RATING', 'type/Float', 'type/Score', b'1', 'The average rating users have given the product. This ranges from 1 - 5', b'1', 0, 1, NULL, 'Rating', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":23},\"type\":{\"type/Number\":{\"min\":0.0,\"max\":5.0,\"avg\":3.4715000000000007}}}', 3, 'DOUBLE', 'auto-list'),
(3, '2018-10-24 03:39:46', '2018-10-24 03:39:51', 'PRICE', 'type/Float', NULL, b'1', 'The list price of the product. Note that this is not always the price the product sold for due to discounts, promotions, etc.', b'1', 0, 1, NULL, 'Price', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":170},\"type\":{\"type/Number\":{\"min\":15.691943673970439,\"max\":98.81933684368194,\"avg\":55.74639966792074}}}', 3, 'DOUBLE', NULL),
(4, '2018-10-24 03:39:46', '2018-10-24 03:39:46', 'ID', 'type/BigInteger', 'type/PK', b'1', 'The numerical product number. Only used internally. All external communication should use the title or EAN.', b'1', 0, 1, NULL, 'ID', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'BIGINT', NULL),
(5, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'TITLE', 'type/Text', 'type/Title', b'1', 'The name of the product as it should be displayed to customers.', b'1', 0, 1, NULL, 'Title', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":199},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":21.495}}}', 3, 'VARCHAR', NULL),
(6, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'CATEGORY', 'type/Text', 'type/Category', b'1', 'The type of product, valid values include: Doohicky, Gadget, Gizmo and Widget', b'1', 0, 1, NULL, 'Category', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":4},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.375}}}', 3, 'VARCHAR', 'auto-list'),
(7, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'CREATED_AT', 'type/DateTime', 'type/CreationTimestamp', b'1', 'The date the product was added to our catalog.', b'1', 0, 1, NULL, 'Created At', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":186},\"type\":{\"type/DateTime\":{\"earliest\":\"2016-04-26T00:00:00.000Z\",\"latest\":\"2019-04-15T00:00:00.000Z\"}}}', 3, 'TIMESTAMP', NULL),
(8, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'VENDOR', 'type/Text', 'type/Company', b'1', 'The source of the product.', b'1', 0, 1, NULL, 'Vendor', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":200},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":20.6}}}', 3, 'VARCHAR', NULL),
(9, '2018-10-24 03:39:46', '2018-10-24 03:39:52', 'USER_ID', 'type/Integer', 'type/FK', b'1', 'The id of the user who made this order. Note that in some cases where an order was created on behalf of a customer who phoned the order in, this might be the employee who handled the request.', b'1', 0, 2, NULL, 'User ID', 'normal', 21, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":929}}', 3, 'INTEGER', NULL),
(10, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'DISCOUNT', 'type/Float', 'type/Discount', b'1', 'Discount amount.', b'1', 0, 2, NULL, 'Discount', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":701},\"type\":{\"type/Number\":{\"min\":0.17088996672584322,\"max\":61.69684269960571,\"avg\":5.161255547580321}}}', 3, 'DOUBLE', NULL),
(11, '2018-10-24 03:39:46', '2018-10-24 03:39:52', 'PRODUCT_ID', 'type/Integer', 'type/FK', b'1', 'The product ID. This is an internal identifier for the product, NOT the SKU.', b'1', 0, 2, NULL, 'Product ID', 'normal', 4, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":200}}', 3, 'INTEGER', NULL),
(12, '2018-10-24 03:39:46', '2018-10-24 03:39:46', 'ID', 'type/BigInteger', 'type/PK', b'1', 'This is a unique ID for the product. It is also called the “Invoice number” or “Confirmation number” in customer facing emails and screens.', b'1', 0, 2, NULL, 'ID', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'BIGINT', NULL),
(13, '2018-10-24 03:39:46', '2018-10-24 03:39:52', 'SUBTOTAL', 'type/Float', NULL, b'1', 'The raw, pre-tax cost of the order. Note that this might be different in the future from the product price due to promotions, credits, etc.', b'1', 0, 2, NULL, 'Subtotal', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":340},\"type\":{\"type/Number\":{\"min\":15.691943673970439,\"max\":148.22900526552291,\"avg\":77.01295465356537}}}', 3, 'DOUBLE', NULL),
(14, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'QUANTITY', 'type/Integer', 'type/Quantity', b'1', 'Number of products bought.', b'1', 0, 2, NULL, 'Quantity', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":62},\"type\":{\"type/Number\":{\"min\":0.0,\"max\":100.0,\"avg\":3.7015}}}', 3, 'INTEGER', 'auto-list'),
(15, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'CREATED_AT', 'type/DateTime', 'type/CreationTimestamp', b'1', 'The date and time an order was submitted.', b'1', 0, 2, NULL, 'Created At', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":1387},\"type\":{\"type/DateTime\":{\"earliest\":\"2016-04-30T00:00:00.000Z\",\"latest\":\"2020-04-19T00:00:00.000Z\"}}}', 3, 'TIMESTAMP', NULL),
(16, '2018-10-24 03:39:46', '2018-10-24 03:39:52', 'TAX', 'type/Float', NULL, b'1', 'This is the amount of local and federal taxes that are collected on the purchase. Note that other governmental fees on some products are not included here, but instead are accounted for in the subtotal.', b'1', 0, 2, NULL, 'Tax', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":797},\"type\":{\"type/Number\":{\"min\":0.0,\"max\":11.12,\"avg\":3.8722099999999875}}}', 3, 'DOUBLE', NULL),
(17, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'TOTAL', 'type/Float', 'type/Income', b'1', 'The total billed amount.', b'1', 0, 2, NULL, 'Total', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":10000},\"type\":{\"type/Number\":{\"min\":12.061602936923117,\"max\":238.32732001721533,\"avg\":82.96014815230829}}}', 3, 'DOUBLE', NULL),
(18, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'LATITUDE', 'type/Float', 'type/Latitude', b'1', 'This is the latitude of the user on sign-up. It might be updated in the future to the last seen location.', b'1', 0, 3, NULL, 'Latitude', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":2491},\"type\":{\"type/Number\":{\"min\":25.775827,\"max\":70.6355001,\"avg\":39.879346704840046}}}', 3, 'DOUBLE', NULL),
(19, '2018-10-24 03:39:46', '2018-10-24 03:39:55', 'BIRTH_DATE', 'type/Date', NULL, b'1', 'The date of birth of the user', b'1', 0, 3, NULL, 'Birth Date', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":2308},\"type\":{\"type/DateTime\":{\"earliest\":\"1958-04-26T00:00:00.000Z\",\"latest\":\"2000-04-03T00:00:00.000Z\"}}}', 3, 'DATE', NULL),
(20, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'NAME', 'type/Text', 'type/Name', b'1', 'The name of the user who owns an account', b'1', 0, 3, NULL, 'Name', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":2499},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":13.532}}}', 3, 'VARCHAR', NULL),
(21, '2018-10-24 03:39:46', '2018-10-24 03:39:46', 'ID', 'type/BigInteger', 'type/PK', b'1', 'A unique identifier given to each user.', b'1', 0, 3, NULL, 'ID', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'BIGINT', NULL),
(22, '2018-10-24 03:39:46', '2018-10-24 03:39:55', 'ADDRESS', 'type/Text', NULL, b'1', 'The street address of the account’s billing address', b'1', 0, 3, NULL, 'Address', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":2490},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":20.85}}}', 3, 'VARCHAR', NULL),
(23, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'LONGITUDE', 'type/Float', 'type/Longitude', b'1', 'This is the longitude of the user on sign-up. It might be updated in the future to the last seen location.', b'1', 0, 3, NULL, 'Longitude', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":2491},\"type\":{\"type/Number\":{\"min\":-166.5425726,\"max\":-67.96735199999999,\"avg\":-95.18741780364007}}}', 3, 'DOUBLE', NULL),
(24, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'SOURCE', 'type/Text', 'type/Source', b'1', 'The channel through which we acquired this user. Valid values include: Affiliate, Facebook, Google, Organic and Twitter', b'1', 0, 3, NULL, 'Source', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":5},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":7.4084}}}', 3, 'VARCHAR', 'auto-list'),
(25, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'EMAIL', 'type/Text', 'type/Email', b'1', 'The contact email for the account.', b'1', 0, 3, NULL, 'Email', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":2500},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":1.0,\"average-length\":24.1824}}}', 3, 'VARCHAR', NULL),
(26, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'CREATED_AT', 'type/DateTime', 'type/CreationTimestamp', b'1', 'The date the user record was created. Also referred to as the user’s \"join date\"', b'1', 0, 3, NULL, 'Created At', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":992},\"type\":{\"type/DateTime\":{\"earliest\":\"2016-04-19T00:00:00.000Z\",\"latest\":\"2019-04-19T00:00:00.000Z\"}}}', 3, 'TIMESTAMP', NULL),
(27, '2018-10-24 03:39:46', '2018-10-24 03:39:55', 'ZIP', 'type/Text', 'type/ZipCode', b'1', 'The postal code of the account’s billing address', b'1', 0, 3, NULL, 'Zip', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":2234},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":5.0}}}', 3, 'CHAR', NULL),
(28, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'STATE', 'type/Text', 'type/State', b'1', 'The state or province of the account’s billing address', b'1', 0, 3, NULL, 'State', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":49},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":2.0}}}', 3, 'CHAR', 'auto-list'),
(29, '2018-10-24 03:39:46', '2018-10-24 03:39:55', 'PASSWORD', 'type/Text', NULL, b'1', 'This is the salted password of the user. It should not be visible', b'1', 0, 3, NULL, 'Password', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":2500},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":36.0}}}', 3, 'VARCHAR', NULL),
(30, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'CITY', 'type/Text', 'type/City', b'1', 'The city of the account’s billing address', b'1', 0, 3, NULL, 'City', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":1966},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":8.284}}}', 3, 'VARCHAR', NULL),
(31, '2018-10-24 03:39:46', '2018-10-24 03:39:55', 'PRODUCT_ID', 'type/Integer', 'type/FK', b'1', 'The product the review was for', b'1', 0, 4, NULL, 'Product ID', 'normal', 4, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":176}}', 3, 'INTEGER', NULL),
(32, '2018-10-24 03:39:46', '2018-10-24 03:39:46', 'ID', 'type/BigInteger', 'type/PK', b'1', 'A unique internal identifier for the review. Should not be used externally.', b'1', 0, 4, NULL, 'ID', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'BIGINT', NULL),
(33, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'BODY', 'type/Text', 'type/Description', b'1', 'The review the user left. Limited to 2000 characters.', b'0', 0, 4, NULL, 'Body', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":1112},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":177.41996402877697}}}', 3, 'CLOB', NULL),
(34, '2018-10-24 03:39:46', '2018-10-24 03:39:55', 'REVIEWER', 'type/Text', NULL, b'1', 'The user who left the review', b'1', 0, 4, NULL, 'Reviewer', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":1076},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":9.972122302158274}}}', 3, 'VARCHAR', NULL),
(35, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'CREATED_AT', 'type/DateTime', 'type/CreationTimestamp', b'1', 'The day and time a review was written by a user.', b'1', 0, 4, NULL, 'Created At', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":720},\"type\":{\"type/DateTime\":{\"earliest\":\"2016-06-03T00:00:00.000Z\",\"latest\":\"2020-04-19T00:00:00.000Z\"}}}', 3, 'TIMESTAMP', NULL),
(36, '2018-10-24 03:39:46', '2018-10-24 03:39:56', 'RATING', 'type/Integer', 'type/Score', b'1', 'The rating (on a scale of 1-5) the user left.', b'1', 0, 4, NULL, 'Rating', 'normal', NULL, '2018-10-24 03:39:56', NULL, NULL, '{\"global\":{\"distinct-count\":5},\"type\":{\"type/Number\":{\"min\":1.0,\"max\":5.0,\"avg\":3.987410071942446}}}', 3, 'SMALLINT', 'auto-list'),
(37, '2018-10-24 04:20:25', '2018-10-24 04:53:44', 'Direccion', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Direccion', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":8842},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":29.1813}}}', 3, 'VARCHAR', 'search'),
(38, '2018-10-24 04:20:25', '2018-10-24 04:54:15', 'TipoDelito', 'type/Integer', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Tipo Delito', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":171},\"type\":{\"type/Number\":{\"min\":10103.0,\"max\":60103.0,\"avg\":32130.8958}}}', 3, 'INT', 'none'),
(39, '2018-10-24 04:20:25', '2018-10-24 04:54:10', 'Time5', 'type/Time', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Time5', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":7179},\"type\":{\"type/DateTime\":{\"earliest\":\"1970-01-01T00:00:00.000Z\",\"latest\":\"1970-01-01T23:59:39.000Z\"}}}', 3, 'TIME', 'none'),
(40, '2018-10-24 04:20:25', '2018-10-24 04:53:35', 'Dependencia', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 5, NULL, 'Dependencia', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":27},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":4.1143}}}', 3, 'VARCHAR', 'list'),
(41, '2018-10-24 04:20:25', '2018-10-24 04:20:38', 'Municipio', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Municipio', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":44},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":9.0669}}}', 3, 'VARCHAR', 'auto-list'),
(42, '2018-10-24 04:20:25', '2018-10-24 04:54:05', 'Time1', 'type/Time', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Time1', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":7201},\"type\":{\"type/DateTime\":{\"earliest\":\"1970-01-01T00:00:00.000Z\",\"latest\":\"1970-01-01T23:59:50.000Z\"}}}', 3, 'TIME', 'none'),
(43, '2018-10-24 04:20:25', '2018-10-24 04:20:35', 'Hora', 'type/Time', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Hora', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":9392},\"type\":{\"type/DateTime\":{\"earliest\":\"1970-01-01T00:00:00.000Z\",\"latest\":\"1970-01-01T23:59:52.000Z\"}}}', 3, 'TIME', NULL),
(44, '2018-10-24 04:20:25', '2018-10-25 18:40:25', 'longitud', 'type/Decimal', 'type/Longitude', b'1', NULL, b'1', 0, 5, NULL, 'Longitud', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":7952},\"type\":{\"type/Number\":{\"min\":-100.861013,\"max\":-99.284276,\"avg\":-100.29503817539998}}}', 3, 'DECIMAL', 'none'),
(45, '2018-10-24 04:20:25', '2018-10-24 04:20:35', 'Ciudad', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Ciudad', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":2035},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":16.5106}}}', 3, 'VARCHAR', NULL),
(46, '2018-10-24 04:20:25', '2018-10-24 04:53:48', 'Fecha', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 5, NULL, 'Fecha', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":4},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":8.0}}}', 3, 'VARCHAR', 'list'),
(47, '2018-10-24 04:20:25', '2018-10-24 04:20:35', 'Juris', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Juris', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":2116},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":5.0004}}}', 3, 'VARCHAR', NULL),
(48, '2018-10-24 04:20:25', '2018-10-24 04:20:38', 'CL', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 5, NULL, 'Cl', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":6},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":1.0001}}}', 3, 'VARCHAR', 'auto-list'),
(49, '2018-10-24 04:20:25', '2018-10-24 04:20:25', 'ID', 'type/Integer', 'type/PK', b'1', NULL, b'1', 0, 5, NULL, 'ID', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'INT', NULL),
(50, '2018-10-24 04:20:25', '2018-10-24 04:54:20', 'Unidad', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Unidad', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":1230},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":4.1208}}}', 3, 'VARCHAR', 'search'),
(51, '2018-10-24 04:20:25', '2018-10-24 04:53:39', 'Despacho', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Despacho', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":253},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":5.9158}}}', 3, 'VARCHAR', 'search'),
(52, '2018-10-24 04:20:25', '2018-10-24 04:53:29', 'Delito', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Delito', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":171},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":26.4584}}}', 3, 'VARCHAR', 'search'),
(53, '2018-10-24 04:20:25', '2018-10-24 04:20:38', 'COL 20', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Col 20', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":1},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":0.0}}}', 3, 'VARCHAR', 'auto-list'),
(54, '2018-10-24 04:20:25', '2018-10-25 18:40:33', 'latitud', 'type/Decimal', 'type/Latitude', b'1', NULL, b'1', 0, 5, NULL, 'Latitud', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":7899},\"type\":{\"type/Number\":{\"min\":23.834842,\"max\":27.004678,\"avg\":25.714043898300034}}}', 3, 'DECIMAL', 'none'),
(55, '2018-10-24 04:20:25', '2018-10-24 04:20:38', 'S', 'type/Text', NULL, b'1', NULL, b'1', 0, 5, NULL, 'S', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":1},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":0.0}}}', 3, 'VARCHAR', 'auto-list'),
(56, '2018-10-24 04:20:25', '2018-10-24 04:54:07', 'Time3', 'type/Time', NULL, b'1', NULL, b'1', 0, 5, NULL, 'Time3', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":7047},\"type\":{\"type/DateTime\":{\"earliest\":\"1970-01-01T00:00:00.000Z\",\"latest\":\"1970-01-01T23:59:57.000Z\"}}}', 3, 'TIME', 'none'),
(57, '2018-10-24 04:20:25', '2018-10-24 04:20:38', 'hora', 'type/Time', NULL, b'1', NULL, b'1', 0, 6, NULL, 'Hora', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":8716},\"type\":{\"type/DateTime\":{\"earliest\":\"1970-01-01T00:00:00.000Z\",\"latest\":\"1970-01-01T08:09:31.000Z\"}}}', 3, 'TIME', NULL),
(58, '2018-10-24 04:20:25', '2018-10-24 04:54:36', 'longitud', 'type/Float', NULL, b'1', NULL, b'1', 0, 6, NULL, 'Longitud', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":792},\"type\":{\"type/Number\":{\"min\":-100.50177001953125,\"max\":-99.74458312988281,\"avg\":-100.25103844604492}}}', 3, 'FLOAT', 'none'),
(59, '2018-10-24 04:20:25', '2018-10-24 04:20:43', 'COL 8', 'type/Integer', NULL, b'1', NULL, b'1', 0, 6, NULL, 'Col 8', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":56},\"type\":{\"type/Number\":{\"min\":0.0,\"max\":103.0,\"avg\":1.1823}}}', 3, 'INT', NULL),
(60, '2018-10-24 04:20:25', '2018-10-24 04:54:26', 'Fecha', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 6, NULL, 'Fecha', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":1},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":10.0}}}', 3, 'VARCHAR', 'list'),
(61, '2018-10-24 04:20:25', '2018-10-24 04:20:38', 'COL 4', 'type/Text', NULL, b'1', NULL, b'1', 0, 6, NULL, 'Col 4', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":33},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":10.0}}}', 3, 'VARCHAR', 'auto-list'),
(62, '2018-10-24 04:20:25', '2018-10-24 04:20:25', 'ID', 'type/Integer', 'type/PK', b'1', NULL, b'1', 0, 6, NULL, 'ID', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'INT', NULL),
(63, '2018-10-24 04:20:25', '2018-10-24 04:54:41', 'vehiculo', 'type/Text', NULL, b'1', NULL, b'1', 0, 6, NULL, 'Vehiculo', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":33},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":5.9657}}}', 3, 'VARCHAR', 'list'),
(64, '2018-10-24 04:20:25', '2018-10-24 04:54:31', 'latitud', 'type/Float', NULL, b'1', NULL, b'1', 0, 6, NULL, 'Latitud', 'normal', NULL, '2018-10-24 04:20:38', NULL, NULL, '{\"global\":{\"distinct-count\":1748},\"type\":{\"type/Number\":{\"min\":25.239070892333984,\"max\":25.916690826416016,\"avg\":25.69765868034363}}}', 3, 'FLOAT', 'none'),
(65, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 30', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 30', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(66, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 32', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 32', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(67, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 35', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 35', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(68, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 7', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 7', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(69, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 10', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 10', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(70, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 15', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 15', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(71, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 17', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 17', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(72, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 13', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 13', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(73, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 1', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 1', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(74, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 12', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 12', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(75, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 25', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 25', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(76, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 36', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 36', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(77, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 6', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 6', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(78, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 26', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 26', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(79, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 11', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 11', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(80, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 14', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 14', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(81, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 22', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 22', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(82, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 19', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 19', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(83, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 4', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 4', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(84, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 24', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 24', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(85, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 33', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 33', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(86, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 21', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 21', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(87, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 5', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 5', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(88, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 18', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 18', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(89, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 31', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 31', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(90, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 2', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 2', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(91, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 8', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 8', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(92, '2018-10-29 22:51:44', '2018-10-29 22:51:44', 'COL 20', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 20', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(93, '2018-10-29 22:51:45', '2018-10-29 22:51:45', 'COL 29', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 29', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(94, '2018-10-29 22:51:45', '2018-10-29 22:51:45', 'COL 27', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 27', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(95, '2018-10-29 22:51:45', '2018-10-29 22:51:45', 'COL 16', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 16', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(96, '2018-10-29 22:51:45', '2018-10-29 22:51:45', 'COL 34', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 34', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(97, '2018-10-29 22:51:45', '2018-10-29 22:51:45', 'COL 28', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 28', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(98, '2018-10-29 22:51:45', '2018-10-29 22:51:45', 'COL 9', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 9', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(99, '2018-10-29 22:51:45', '2018-10-29 22:51:45', 'COL 23', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 23', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(100, '2018-10-29 22:51:45', '2018-10-29 22:51:45', 'COL 3', 'type/Text', NULL, b'1', NULL, b'1', 0, 7, NULL, 'Col 3', 'normal', NULL, NULL, NULL, NULL, NULL, 0, 'VARCHAR', NULL),
(101, '2018-10-29 23:37:47', '2018-10-30 00:50:23', 'cgrupocorporativo', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Cg Rup O Corpora Ti Vo', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":78},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":17.02184359982525}}}', 3, 'TEXT', NULL),
(102, '2018-10-29 23:37:47', '2018-10-29 23:37:58', 'cpntc3', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Cp Nt C3', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":1730},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":7.925731760594146}}}', 3, 'TEXT', NULL),
(103, '2018-10-29 23:37:47', '2018-10-29 23:40:30', 'cvendedor', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Cv Endedor', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":80},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":10.281345565749236}}}', 3, 'TEXT', 'search'),
(104, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'cejecutivcreacion', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Ce Je Cut Iv Crea Ci On', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":52},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":11.987330712101354}}}', 3, 'TEXT', 'auto-list'),
(105, '2018-10-29 23:37:47', '2018-10-29 23:41:07', 'ccompania', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'C Compania', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":38},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":13.280471821756226}}}', 3, 'TEXT', 'search'),
(106, '2018-10-29 23:37:47', '2018-10-29 23:39:07', 'nopoliza', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'No Poliza', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":1210},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":9.99213630406291}}}', 3, 'TEXT', 'search'),
(107, '2018-10-29 23:37:47', '2018-10-29 23:39:03', 'noendoso', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'No Endoso', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":680},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":3.9349060725207514}}}', 3, 'TEXT', 'search'),
(108, '2018-10-29 23:37:47', '2018-10-29 23:38:51', 'ramo2', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Ramo2', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":8},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":7.918304936653561}}}', 3, 'TEXT', 'search'),
(109, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'ccomesperadacalc3', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Cc Om Es Per Ada Cal C3', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":1575},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.853211009174312}}}', 3, 'TEXT', NULL),
(110, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'conservacion/venta nueva', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 8, NULL, 'Con Serva Cio N/ Venta Nueva', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":2},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":11.588466579292268}}}', 3, 'TEXT', 'auto-list'),
(111, '2018-10-29 23:37:47', '2018-10-29 23:39:49', 'fecharegistro', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Fecha Registro', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":24},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.986020096111839}}}', 3, 'TEXT', 'search'),
(112, '2018-10-29 23:37:47', '2018-10-29 23:39:58', 'fecharealdecancelacion', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Fecha Real De Cancelacion', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":23},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":0.23154215814766274}}}', 3, 'TEXT', 'search'),
(113, '2018-10-29 23:37:47', '2018-10-29 23:40:44', 'cclaveagente', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Cc Lave Agente', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":105},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":14.506334643949323}}}', 3, 'TEXT', 'search'),
(114, '2018-10-29 23:37:47', '2018-10-29 23:38:30', 'vigenciainicial', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Vigencia Inicial', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":153},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.8121450415028395}}}', 3, 'TEXT', 'search'),
(115, '2018-10-29 23:37:47', '2018-10-29 23:39:34', 'incisoAutos', 'type/Integer', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Inciso Autos', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":421},\"type\":{\"type/Number\":{\"min\":0.0,\"max\":11791.0,\"avg\":372.5386631716907}}}', 3, 'INT', 'none'),
(116, '2018-10-29 23:37:47', '2018-10-29 23:38:38', 'tipomovimiento', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Tipomo Vimiento', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":2},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":3.0}}}', 3, 'TEXT', 'search'),
(117, '2018-10-29 23:37:47', '2018-10-29 23:39:46', 'formapago', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Forma Pago', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":7},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":7.82874617737003}}}', 3, 'TEXT', 'search'),
(118, '2018-10-29 23:37:47', '2018-10-29 23:40:38', 'anosvigencia', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Anos Vigencia', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":5},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":9.0}}}', 3, 'TEXT', 'search'),
(119, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'cejecutivoquecancelo', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 8, NULL, 'Ce Je Cut Ivo Que Can Celo', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":23},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":1.3538663171690695}}}', 3, 'TEXT', 'auto-list'),
(120, '2018-10-29 23:37:47', '2018-10-29 23:40:59', 'ccomision', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'C Comision', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":174},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.052861511577108}}}', 3, 'TEXT', 'search'),
(121, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'cpolizaquerenovo', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Cp O Liza Que Re Novo', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":170},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":1.765399737876802}}}', 3, 'TEXT', NULL),
(122, '2018-10-29 23:37:47', '2018-10-29 23:38:42', 'subramo', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Sub Ramo', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":44},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":9.707295762341634}}}', 3, 'TEXT', 'search'),
(123, '2018-10-29 23:37:47', '2018-10-29 23:38:56', 'poliza', 'type/Integer', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Poliza', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":1210},\"type\":{\"type/Number\":{\"min\":95492.0,\"max\":120791.0,\"avg\":117257.6627348187}}}', 3, 'INT', 'none'),
(124, '2018-10-29 23:37:47', '2018-10-29 23:39:29', 'motivocancelacion', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Motivo Cancelacion', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":9},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":0.5679335954565312}}}', 3, 'TEXT', 'search'),
(125, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'status', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 8, NULL, 'Status', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":4},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.096985583224115}}}', 3, 'TEXT', 'auto-list'),
(126, '2018-10-29 23:37:47', '2018-10-29 23:38:21', 'vigenciafinal', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Vigencia Final', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":231},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.870249017038008}}}', 3, 'TEXT', 'search'),
(127, '2018-10-29 23:37:47', '2018-10-29 23:40:52', 'ccliente', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'C Cliente', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":822},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":19.589340323285278}}}', 3, 'TEXT', 'search'),
(128, '2018-10-29 23:37:47', '2018-10-29 23:38:48', 'statuspoliza', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Status Poliza', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":4},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.0799475753604195}}}', 3, 'TEXT', 'search'),
(129, '2018-10-29 23:37:47', '2018-10-29 23:40:11', 'fechacreacion', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Fecha Creacion', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":67},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":6.859327217125382}}}', 3, 'TEXT', 'search'),
(130, '2018-10-29 23:37:47', '2018-10-29 23:38:40', 'tipoendoso', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Tipo Endoso', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":6},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":1.8492791612057666}}}', 3, 'TEXT', 'search'),
(131, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'oficina', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 8, NULL, 'Oficina', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":4},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":3.0}}}', 3, 'TEXT', 'auto-list'),
(132, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'serie', 'type/Integer', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Serie', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":271},\"type\":{\"type/Number\":{\"min\":1.0,\"max\":1677.0,\"avg\":61.49410222804718}}}', 3, 'INT', NULL),
(133, '2018-10-29 23:37:47', '2018-10-29 23:39:16', 'nocliente', 'type/Integer', NULL, b'1', NULL, b'1', 0, 8, NULL, 'No Cliente', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":822},\"type\":{\"type/Number\":{\"min\":2.0,\"max\":29661.0,\"avg\":16372.095238095239}}}', 3, 'INT', 'none'),
(134, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'canal', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 8, NULL, 'Canal', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":2},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":9.061598951507209}}}', 3, 'TEXT', 'auto-list'),
(135, '2018-10-29 23:37:47', '2018-10-29 23:40:21', 'fechacancelacion', 'type/Text', NULL, b'1', NULL, b'1', 0, 8, NULL, 'Fecha Cancelacion', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":26},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":0.23023154215814767}}}', 3, 'TEXT', 'search'),
(136, '2018-10-29 23:37:47', '2018-10-29 23:37:59', 'moneda', 'type/Text', 'type/Category', b'1', NULL, b'1', 0, 8, NULL, 'Moneda', 'normal', NULL, '2018-10-29 23:37:59', NULL, NULL, '{\"global\":{\"distinct-count\":3},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":2.0458715596330275}}}', 3, 'TEXT', 'auto-list');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metabase_fieldvalues`
--

CREATE TABLE `metabase_fieldvalues` (
  `id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `values` text,
  `human_readable_values` text,
  `field_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `metabase_fieldvalues`
--

INSERT INTO `metabase_fieldvalues` (`id`, `created_at`, `updated_at`, `values`, `human_readable_values`, `field_id`) VALUES
(1, '2018-10-24 03:39:56', '2018-10-30 00:50:01', '[0.0,2.0,2.5,2.7,3.0,3.1,3.2,3.3,3.4,3.5,3.6,3.7,3.8,3.9,4.0,4.1,4.2,4.3,4.4,4.5,4.6,4.8,5.0]', NULL, 2),
(2, '2018-10-24 03:39:56', '2018-10-30 00:50:01', '[\"Doohickey\",\"Gadget\",\"Gizmo\",\"Widget\"]', NULL, 6),
(3, '2018-10-24 03:39:57', '2018-10-30 00:50:05', '[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,63,65,67,68,69,70,71,72,73,75,78,82,83,88,100]', NULL, 14),
(4, '2018-10-24 03:39:57', '2018-10-30 00:50:07', '[\"Affiliate\",\"Facebook\",\"Google\",\"Organic\",\"Twitter\"]', NULL, 24),
(5, '2018-10-24 03:39:57', '2018-10-30 00:50:07', '[\"AK\",\"AL\",\"AR\",\"AZ\",\"CA\",\"CO\",\"CT\",\"DE\",\"FL\",\"GA\",\"IA\",\"ID\",\"IL\",\"IN\",\"KS\",\"KY\",\"LA\",\"MA\",\"MD\",\"ME\",\"MI\",\"MN\",\"MO\",\"MS\",\"MT\",\"NC\",\"ND\",\"NE\",\"NH\",\"NJ\",\"NM\",\"NV\",\"NY\",\"OH\",\"OK\",\"OR\",\"PA\",\"RI\",\"SC\",\"SD\",\"TN\",\"TX\",\"UT\",\"VA\",\"VT\",\"WA\",\"WI\",\"WV\",\"WY\"]', NULL, 28),
(6, '2018-10-24 03:39:57', '2018-10-30 00:50:08', '[1,2,3,4,5]', NULL, 36),
(7, '2018-10-24 04:20:39', '2018-10-30 00:50:12', '[\"\",\"BOM\",\"C5\",\"C5OS\",\"CPP\",\"CRO\",\"CRUM\",\"DSPE\",\"FZACIVIL\",\"PAL\",\"PAP\",\"PAUX\",\"PCF\",\"PCG\",\"PCIVIL\",\"PCJ\",\"PCMTY\",\"PES\",\"PF\",\"PGAR\",\"PGN\",\"PGT\",\"PJU\",\"PLI\",\"PMI\",\"PMON\",\"PRUR\",\"PSANT\",\"PSC\",\"PSH\",\"PSN\",\"PSPE\",\"SEDENA\",\"SPBAN\",\"SVTM\"]', NULL, 40),
(8, '2018-10-24 04:20:39', '2018-10-30 00:50:12', '[\"\",\"ABASOLO\",\"AGUALEGUAS\",\"ALDAMAS\",\"ALLENDE\",\"ANAHUAC\",\"APODACA\",\"ARAMBERRI\",\"BUSTAMANTE\",\"CADEREYTA\",\"CADEREYTA JIM?NEZ\",\"CERRALVO\",\"CHINA\",\"CIENEGA DE FLORES\",\"CI?NEGA DE FLORES\",\"DOCTOR ARROYO\",\"DOCTOR COSS\",\"DOCTOR GONZALEZ\",\"EL CARMEN\",\"ESCOBEDO\",\"GALEANA\",\"GARCIA\",\"GARC?A\",\"GENERAL BRAVO\",\"GENERAL ESCOBEDO\",\"GENERAL TERAN\",\"GENERAL TREVIÐO\",\"GENERAL ZUAZUA\",\"GUADALUPE\",\"HERRERAS\",\"HIDALGO\",\"HIGUERAS\",\"HUALAHUISES\",\"ITURBIDE\",\"JUAREZ\",\"JU?REZ\",\"LAMPAZOS DE NARANJO\",\"LINARES\",\"MARIN\",\"MELCHOR OCAMPO\",\"MIER Y NORIEGA\",\"MINA\",\"MONTEMORELOS\",\"MONTERREY\",\"PARAS\",\"PESQUERIA\",\"PESQUER?A\",\"RAMONES\",\"RAYONES\",\"SABINAS HIDALGO\",\"SALINAS VICTORIA\",\"SAN NICOLAS\",\"SAN NICOL?S DE LOS GARZA\",\"SAN PEDRO\",\"SAN PEDRO GARZA GARC?A\",\"SANTA CATARINA\",\"SANTIAGO\",\"VALLECILLO\",\"VILLALDAMA\",\"ZUAZUA\"]', NULL, 41),
(9, '2018-10-24 04:20:39', '2018-10-30 00:50:13', '[\"05/07/18\",\"05/09/18\",\"05/11/18\",\"05/12/18\",\"05/13/18\",\"05/14/18\",\"05/15/18\",\"05/16/18\",\"05/17/18\",\"05/18/18\",\"05/19/18\",\"05/20/18\",\"05/21/18\",\"05/22/18\",\"05/23/18\",\"05/25/18\",\"05/26/18\",\"05/27/18\",\"05/28/18\",\"05/29/18\",\"05/30/18\",\"05/31/18\",\"06/01/18\",\"06/02/18\",\"06/03/18\",\"06/04/18\",\"06/05/18\",\"06/06/18\",\"06/07/18\",\"06/08/18\",\"06/09/18\",\"06/10/18\",\"06/11/18\",\"06/12/18\",\"06/13/18\",\"06/14/18\",\"06/15/18\",\"06/16/18\",\"06/17/18\",\"06/18/18\",\"06/19/18\",\"06/20/18\",\"06/21/18\",\"06/22/18\",\"06/23/18\",\"06/24/18\",\"06/25/18\",\"06/26/18\",\"06/27/18\",\"06/28/18\",\"06/29/18\",\"06/30/18\",\"07/01/18\",\"07/02/18\",\"07/03/18\",\"07/04/18\",\"07/05/18\",\"07/06/18\",\"07/07/18\",\"07/08/18\",\"07/09/18\",\"07/11/18\",\"07/12/18\",\"07/13/18\",\"07/14/18\",\"07/15/18\",\"07/16/18\",\"07/17/18\",\"07/18/18\",\"07/19/18\",\"07/20/18\",\"07/21/18\",\"07/22/18\",\"07/23/18\",\"07/24/18\",\"07/25/18\",\"07/26/18\",\"07/27/18\",\"07/28/18\",\"07/29/18\",\"07/30/18\",\"07/31/18\"]', NULL, 46),
(10, '2018-10-24 04:20:40', '2018-10-30 00:50:13', '[\"0\",\"1\",\"10\",\"11\",\"12\",\"14\",\"19\",\"2\",\"20\",\"21\",\"3\",\"5\",\"6\",\"7\",\"9\"]', NULL, 48),
(11, '2018-10-24 04:20:40', '2018-10-30 00:50:13', '[null]', NULL, 53),
(12, '2018-10-24 04:20:40', '2018-10-30 00:50:13', '[null]', NULL, 55),
(13, '2018-10-24 04:20:47', '2018-10-30 00:50:19', '[\"04/07/2018\",\"05/07/2018\",\"06/07/2018\",\"08/07/2018\",\"18/05/2018\",\"19/05/2018\",\"20/05/2018\",\"21/05/2018\",\"31/05/2018\"]', NULL, 60),
(14, '2018-10-30 00:50:24', '2018-10-30 00:50:24', '[\"EJECUTIVO 10\",\"EJECUTIVO 101\",\"EJECUTIVO 102\",\"EJECUTIVO 12\",\"EJECUTIVO 13\",\"EJECUTIVO 14\",\"EJECUTIVO 15\",\"EJECUTIVO 16\",\"EJECUTIVO 17\",\"EJECUTIVO 18\",\"EJECUTIVO 2\",\"EJECUTIVO 20\",\"EJECUTIVO 21\",\"EJECUTIVO 22\",\"EJECUTIVO 23\",\"EJECUTIVO 24\",\"EJECUTIVO 25\",\"EJECUTIVO 26\",\"EJECUTIVO 27\",\"EJECUTIVO 29\",\"EJECUTIVO 3\",\"EJECUTIVO 32\",\"EJECUTIVO 33\",\"EJECUTIVO 34\",\"EJECUTIVO 35\",\"EJECUTIVO 36\",\"EJECUTIVO 37\",\"EJECUTIVO 39\",\"EJECUTIVO 40\",\"EJECUTIVO 41\",\"EJECUTIVO 42\",\"EJECUTIVO 43\",\"EJECUTIVO 46\",\"EJECUTIVO 47\",\"EJECUTIVO 48\",\"EJECUTIVO 5\",\"EJECUTIVO 52\",\"EJECUTIVO 54\",\"EJECUTIVO 55\",\"EJECUTIVO 56\",\"EJECUTIVO 57\",\"EJECUTIVO 59\",\"EJECUTIVO 60\",\"EJECUTIVO 61\",\"EJECUTIVO 62\",\"EJECUTIVO 63\",\"EJECUTIVO 64\",\"EJECUTIVO 66\",\"EJECUTIVO 67\",\"EJECUTIVO 69\",\"EJECUTIVO 7\",\"EJECUTIVO 70\",\"EJECUTIVO 71\",\"EJECUTIVO 72\",\"EJECUTIVO 73\",\"EJECUTIVO 74\",\"EJECUTIVO 75\",\"EJECUTIVO 76\",\"EJECUTIVO 77\",\"EJECUTIVO 8\",\"EJECUTIVO 80\",\"EJECUTIVO 81\",\"EJECUTIVO 82\",\"EJECUTIVO 85\",\"EJECUTIVO 87\",\"EJECUTIVO 88\",\"EJECUTIVO 89\",\"EJECUTIVO 91\",\"EJECUTIVO 92\",\"EJECUTIVO 93\",\"EJECUTIVO 94\",\"EJECUTIVO 95\",\"EJECUTIVO 97\",\"EJECUTIVO 98\",\"EJECUTIVO 99\"]', NULL, 104),
(15, '2018-10-30 00:50:24', '2018-10-30 00:50:24', '[\"Conservación\",\"Venta Nueva\"]', NULL, 110),
(16, '2018-10-30 00:50:24', '2018-10-30 00:50:24', '[\" \",\"EJECUTIVO 1\",\"EJECUTIVO 101\",\"EJECUTIVO 102\",\"EJECUTIVO 13\",\"EJECUTIVO 14\",\"EJECUTIVO 15\",\"EJECUTIVO 17\",\"EJECUTIVO 18\",\"EJECUTIVO 19\",\"EJECUTIVO 2\",\"EJECUTIVO 20\",\"EJECUTIVO 21\",\"EJECUTIVO 24\",\"EJECUTIVO 26\",\"EJECUTIVO 29\",\"EJECUTIVO 3\",\"EJECUTIVO 30\",\"EJECUTIVO 31\",\"EJECUTIVO 32\",\"EJECUTIVO 33\",\"EJECUTIVO 35\",\"EJECUTIVO 36\",\"EJECUTIVO 37\",\"EJECUTIVO 38\",\"EJECUTIVO 39\",\"EJECUTIVO 4\",\"EJECUTIVO 42\",\"EJECUTIVO 43\",\"EJECUTIVO 44\",\"EJECUTIVO 46\",\"EJECUTIVO 48\",\"EJECUTIVO 5\",\"EJECUTIVO 52\",\"EJECUTIVO 54\",\"EJECUTIVO 55\",\"EJECUTIVO 56\",\"EJECUTIVO 57\",\"EJECUTIVO 6\",\"EJECUTIVO 60\",\"EJECUTIVO 62\",\"EJECUTIVO 63\",\"EJECUTIVO 64\",\"EJECUTIVO 66\",\"EJECUTIVO 69\",\"EJECUTIVO 7\",\"EJECUTIVO 71\",\"EJECUTIVO 73\",\"EJECUTIVO 74\",\"EJECUTIVO 75\",\"EJECUTIVO 78\",\"EJECUTIVO 79\",\"EJECUTIVO 8\",\"EJECUTIVO 80\",\"EJECUTIVO 81\",\"EJECUTIVO 82\",\"EJECUTIVO 85\",\"EJECUTIVO 86\",\"EJECUTIVO 87\",\"EJECUTIVO 88\",\"EJECUTIVO 89\",\"EJECUTIVO 9\",\"EJECUTIVO 93\",\"EJECUTIVO 94\",\"EJECUTIVO 97\",\"EJECUTIVO 99\"]', NULL, 119),
(17, '2018-10-30 00:50:24', '2018-10-30 00:50:24', '[\"ACTIVO\",\"CANCELADA\",\"CERRADA\",\"PRECANCELADA\"]', NULL, 125),
(18, '2018-10-30 00:50:25', '2018-10-30 00:50:25', '[\"COA\",\"MEX\",\"MTY\",\"NOR\"]', NULL, 131),
(19, '2018-10-30 00:50:25', '2018-10-30 00:50:25', '[\"DESPACHO\",\"PROMOTORIA\"]', NULL, 134),
(20, '2018-10-30 00:50:25', '2018-10-30 00:50:25', '[\"MN\",\"UD\",\"USD\"]', NULL, 136);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metabase_table`
--

CREATE TABLE `metabase_table` (
  `id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `name` varchar(254) NOT NULL,
  `rows` bigint(20) DEFAULT NULL,
  `description` text,
  `entity_name` varchar(254) DEFAULT NULL,
  `entity_type` varchar(254) DEFAULT NULL,
  `active` bit(1) NOT NULL,
  `db_id` int(11) NOT NULL,
  `display_name` varchar(254) DEFAULT NULL,
  `visibility_type` varchar(254) DEFAULT NULL,
  `schema` varchar(254) DEFAULT NULL,
  `points_of_interest` text,
  `caveats` text,
  `show_in_getting_started` bit(1) NOT NULL DEFAULT b'0',
  `fields_hash` text COMMENT 'Computed hash of all of the fields associated to this table'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `metabase_table`
--

INSERT INTO `metabase_table` (`id`, `created_at`, `updated_at`, `name`, `rows`, `description`, `entity_name`, `entity_type`, `active`, `db_id`, `display_name`, `visibility_type`, `schema`, `points_of_interest`, `caveats`, `show_in_getting_started`, `fields_hash`) VALUES
(1, '2018-10-24 03:39:45', '2018-10-30 15:40:09', 'PRODUCTS', NULL, 'This is our product catalog. It includes all products ever sold by the Sample Company.', NULL, 'entity/ProductTable', b'1', 1, 'Products', NULL, 'PUBLIC', NULL, NULL, b'0', 'XUpoBqsEUtqhFkJxQ8GLAw=='),
(2, '2018-10-24 03:39:45', '2018-10-30 15:40:09', 'ORDERS', NULL, 'This is a confirmed order for a product from a user.', NULL, 'entity/TransactionTable', b'1', 1, 'Orders', NULL, 'PUBLIC', NULL, NULL, b'0', 't8RtiFJJRS4Yk2PlzHu2GQ=='),
(3, '2018-10-24 03:39:45', '2018-10-30 15:40:09', 'PEOPLE', NULL, 'This is a user account. Note that employees and customer support staff will have accounts.', NULL, 'entity/UserTable', b'1', 1, 'People', NULL, 'PUBLIC', NULL, NULL, b'0', 'zXZkxc07ilj3r9ffXlGVmA=='),
(4, '2018-10-24 03:39:45', '2018-10-30 15:40:09', 'REVIEWS', NULL, 'These are reviews our customers have left on products. Note that these are not tied to orders so it is possible people have reviewed products they did not purchase from us.', NULL, 'entity/GenericTable', b'1', 1, 'Reviews', NULL, 'PUBLIC', NULL, NULL, b'0', 'wDpy4QZQZcKe7UljrQesrA=='),
(5, '2018-10-24 04:20:25', '2018-10-24 04:53:21', 'llamadas', NULL, NULL, NULL, 'entity/GenericTable', b'1', 2, 'Llamadas', NULL, NULL, NULL, NULL, b'0', 'w6Wslv1ELdGJZO3sdAARSA=='),
(6, '2018-10-24 04:20:25', '2018-10-24 04:20:38', 'GPS', NULL, NULL, NULL, 'entity/GenericTable', b'1', 2, 'Gps', NULL, NULL, NULL, NULL, b'0', 'V3rf4Rewl0uoyzYNKpk3Pg=='),
(7, '2018-10-29 22:51:44', '2018-10-29 22:51:47', 'TABLE 1', NULL, NULL, NULL, 'entity/GenericTable', b'1', 3, 'Table 1', NULL, NULL, NULL, NULL, b'0', 'IaJlCMi2WhQH0RJM64bntQ=='),
(8, '2018-10-29 23:37:47', '2018-10-29 23:38:09', 'Polizas', NULL, NULL, NULL, 'entity/GenericTable', b'1', 3, 'Polizas', NULL, NULL, NULL, NULL, b'0', 'hLdg3EajfUJC8kssG3Om7g==');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metric`
--

CREATE TABLE `metric` (
  `id` int(11) NOT NULL,
  `table_id` int(11) NOT NULL,
  `creator_id` int(11) NOT NULL,
  `name` varchar(254) NOT NULL,
  `description` text,
  `archived` bit(1) DEFAULT b'0',
  `definition` text NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `points_of_interest` text,
  `caveats` text,
  `how_is_this_calculated` text,
  `show_in_getting_started` bit(1) NOT NULL DEFAULT b'0'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metric_important_field`
--

CREATE TABLE `metric_important_field` (
  `id` int(11) NOT NULL,
  `metric_id` int(11) NOT NULL,
  `field_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `permissions`
--

CREATE TABLE `permissions` (
  `id` int(11) NOT NULL,
  `object` varchar(254) NOT NULL,
  `group_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `permissions`
--

INSERT INTO `permissions` (`id`, `object`, `group_id`) VALUES
(2, '/collection/root/', 1),
(4, '/db/1/', 1),
(6, '/db/2/', 1),
(8, '/db/3/', 1),
(1, '/', 2),
(3, '/collection/root/', 3),
(5, '/db/1/', 3),
(7, '/db/2/', 3),
(9, '/db/3/', 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `permissions_group`
--

CREATE TABLE `permissions_group` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `permissions_group`
--

INSERT INTO `permissions_group` (`id`, `name`) VALUES
(2, 'Administrators'),
(1, 'All Users'),
(3, 'MetaBot');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `permissions_group_membership`
--

CREATE TABLE `permissions_group_membership` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `group_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `permissions_group_membership`
--

INSERT INTO `permissions_group_membership` (`id`, `user_id`, `group_id`) VALUES
(1, 1, 1),
(2, 1, 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `permissions_revision`
--

CREATE TABLE `permissions_revision` (
  `id` int(11) NOT NULL,
  `before` text NOT NULL COMMENT 'Serialized JSON of the permissions before the changes.',
  `after` text NOT NULL COMMENT 'Serialized JSON of the permissions after the changes.',
  `user_id` int(11) NOT NULL COMMENT 'The ID of the admin who made this set of changes.',
  `created_at` datetime NOT NULL COMMENT 'The timestamp of when these changes were made.',
  `remark` text COMMENT 'Optional remarks explaining why these changes were made.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used to keep track of changes made to permissions.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pulse`
--

CREATE TABLE `pulse` (
  `id` int(11) NOT NULL,
  `creator_id` int(11) NOT NULL,
  `name` varchar(254) DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `skip_if_empty` bit(1) NOT NULL DEFAULT b'0' COMMENT 'Skip a scheduled Pulse if none of its questions have any results',
  `alert_condition` varchar(254) DEFAULT NULL COMMENT 'Condition (i.e. "rows" or "goal") used as a guard for alerts',
  `alert_first_only` bit(1) DEFAULT NULL COMMENT 'True if the alert should be disabled after the first notification',
  `alert_above_goal` bit(1) DEFAULT NULL COMMENT 'For a goal condition, alert when above the goal',
  `collection_id` int(11) DEFAULT NULL COMMENT 'Options ID of Collection this Pulse belongs to.',
  `collection_position` smallint(6) DEFAULT NULL COMMENT 'Optional pinned position for this item in its Collection. NULL means item is not pinned.',
  `archived` bit(1) DEFAULT b'0' COMMENT 'Has this pulse been archived?'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pulse_card`
--

CREATE TABLE `pulse_card` (
  `id` int(11) NOT NULL,
  `pulse_id` int(11) NOT NULL,
  `card_id` int(11) NOT NULL,
  `position` int(11) NOT NULL,
  `include_csv` bit(1) NOT NULL DEFAULT b'0' COMMENT 'True if a CSV of the data should be included for this pulse card',
  `include_xls` bit(1) NOT NULL DEFAULT b'0' COMMENT 'True if a XLS of the data should be included for this pulse card'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pulse_channel`
--

CREATE TABLE `pulse_channel` (
  `id` int(11) NOT NULL,
  `pulse_id` int(11) NOT NULL,
  `channel_type` varchar(32) NOT NULL,
  `details` text NOT NULL,
  `schedule_type` varchar(32) NOT NULL,
  `schedule_hour` int(11) DEFAULT NULL,
  `schedule_day` varchar(64) DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `schedule_frame` varchar(32) DEFAULT NULL,
  `enabled` bit(1) NOT NULL DEFAULT b'1'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pulse_channel_recipient`
--

CREATE TABLE `pulse_channel_recipient` (
  `id` int(11) NOT NULL,
  `pulse_channel_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_BLOB_TRIGGERS`
--

CREATE TABLE `QRTZ_BLOB_TRIGGERS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `TRIGGER_NAME` varchar(200) NOT NULL,
  `TRIGGER_GROUP` varchar(200) NOT NULL,
  `BLOB_DATA` blob
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_CALENDARS`
--

CREATE TABLE `QRTZ_CALENDARS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `CALENDAR_NAME` varchar(200) NOT NULL,
  `CALENDAR` blob NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_CRON_TRIGGERS`
--

CREATE TABLE `QRTZ_CRON_TRIGGERS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `TRIGGER_NAME` varchar(200) NOT NULL,
  `TRIGGER_GROUP` varchar(200) NOT NULL,
  `CRON_EXPRESSION` varchar(120) NOT NULL,
  `TIME_ZONE_ID` varchar(80) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

--
-- Volcado de datos para la tabla `QRTZ_CRON_TRIGGERS`
--

INSERT INTO `QRTZ_CRON_TRIGGERS` (`SCHED_NAME`, `TRIGGER_NAME`, `TRIGGER_GROUP`, `CRON_EXPRESSION`, `TIME_ZONE_ID`) VALUES
('MetabaseScheduler', 'metabase.task.abandonment-emails.trigger', 'DEFAULT', '0 0 12 * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.anonymous-stats.trigger', 'DEFAULT', '0 15 7 * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.follow-up-emails.trigger', 'DEFAULT', '0 0 12 * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.send-pulses.trigger', 'DEFAULT', '0 0 * * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.sync-and-analyze.trigger.1', 'DEFAULT', '0 50 * * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.sync-and-analyze.trigger.2', 'DEFAULT', '0 50 * * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.sync-and-analyze.trigger.3', 'DEFAULT', '0 50 * * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.update-field-values.trigger.1', 'DEFAULT', '0 50 0 * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.update-field-values.trigger.2', 'DEFAULT', '0 50 0 * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.update-field-values.trigger.3', 'DEFAULT', '0 50 0 * * ? *', 'GMT'),
('MetabaseScheduler', 'metabase.task.upgrade-checks.trigger', 'DEFAULT', '0 15 6,18 * * ? *', 'GMT');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_FIRED_TRIGGERS`
--

CREATE TABLE `QRTZ_FIRED_TRIGGERS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `ENTRY_ID` varchar(95) NOT NULL,
  `TRIGGER_NAME` varchar(200) NOT NULL,
  `TRIGGER_GROUP` varchar(200) NOT NULL,
  `INSTANCE_NAME` varchar(200) NOT NULL,
  `FIRED_TIME` bigint(20) NOT NULL,
  `SCHED_TIME` bigint(20) DEFAULT NULL,
  `PRIORITY` int(11) NOT NULL,
  `STATE` varchar(16) NOT NULL,
  `JOB_NAME` varchar(200) DEFAULT NULL,
  `JOB_GROUP` varchar(200) DEFAULT NULL,
  `IS_NONCONCURRENT` bit(1) DEFAULT NULL,
  `REQUESTS_RECOVERY` bit(1) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_JOB_DETAILS`
--

CREATE TABLE `QRTZ_JOB_DETAILS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `JOB_NAME` varchar(200) NOT NULL,
  `JOB_GROUP` varchar(200) NOT NULL,
  `DESCRIPTION` varchar(250) DEFAULT NULL,
  `JOB_CLASS_NAME` varchar(250) NOT NULL,
  `IS_DURABLE` bit(1) NOT NULL,
  `IS_NONCONCURRENT` bit(1) NOT NULL,
  `IS_UPDATE_DATA` bit(1) NOT NULL,
  `REQUESTS_RECOVERY` bit(1) NOT NULL,
  `JOB_DATA` blob
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

--
-- Volcado de datos para la tabla `QRTZ_JOB_DETAILS`
--

INSERT INTO `QRTZ_JOB_DETAILS` (`SCHED_NAME`, `JOB_NAME`, `JOB_GROUP`, `DESCRIPTION`, `JOB_CLASS_NAME`, `IS_DURABLE`, `IS_NONCONCURRENT`, `IS_UPDATE_DATA`, `REQUESTS_RECOVERY`, `JOB_DATA`) VALUES
('MetabaseScheduler', 'metabase.task.abandonment-emails.job', 'DEFAULT', NULL, 'metabase.task.follow_up_emails.AbandonmentEmail', b'0', b'0', b'0', b'0', 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787000737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f40000000000010770800000010000000007800),
('MetabaseScheduler', 'metabase.task.anonymous-stats.job', 'DEFAULT', NULL, 'metabase.task.send_anonymous_stats.SendAnonymousUsageStats', b'0', b'0', b'0', b'0', 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787000737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f40000000000010770800000010000000007800),
('MetabaseScheduler', 'metabase.task.follow-up-emails.job', 'DEFAULT', NULL, 'metabase.task.follow_up_emails.FollowUpEmail', b'0', b'0', b'0', b'0', 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787000737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f40000000000010770800000010000000007800),
('MetabaseScheduler', 'metabase.task.send-pulses.job', 'DEFAULT', NULL, 'metabase.task.send_pulses.SendPulses', b'0', b'0', b'0', b'0', 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787000737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f40000000000010770800000010000000007800),
('MetabaseScheduler', 'metabase.task.sync-and-analyze.job', 'DEFAULT', 'sync-and-analyze for all databases', 'metabase.task.sync_databases.SyncAndAnalyzeDatabase', b'1', b'1', b'0', b'0', 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787000737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f40000000000010770800000010000000007800),
('MetabaseScheduler', 'metabase.task.update-field-values.job', 'DEFAULT', 'update-field-values for all databases', 'metabase.task.sync_databases.UpdateFieldValues', b'1', b'1', b'0', b'0', 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787000737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f40000000000010770800000010000000007800),
('MetabaseScheduler', 'metabase.task.upgrade-checks.job', 'DEFAULT', NULL, 'metabase.task.upgrade_checks.CheckForNewVersions', b'0', b'0', b'0', b'0', 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787000737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f40000000000010770800000010000000007800);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_LOCKS`
--

CREATE TABLE `QRTZ_LOCKS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `LOCK_NAME` varchar(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

--
-- Volcado de datos para la tabla `QRTZ_LOCKS`
--

INSERT INTO `QRTZ_LOCKS` (`SCHED_NAME`, `LOCK_NAME`) VALUES
('MetabaseScheduler', 'STATE_ACCESS'),
('MetabaseScheduler', 'TRIGGER_ACCESS');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_PAUSED_TRIGGER_GRPS`
--

CREATE TABLE `QRTZ_PAUSED_TRIGGER_GRPS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `TRIGGER_GROUP` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_SCHEDULER_STATE`
--

CREATE TABLE `QRTZ_SCHEDULER_STATE` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `INSTANCE_NAME` varchar(200) NOT NULL,
  `LAST_CHECKIN_TIME` bigint(20) NOT NULL,
  `CHECKIN_INTERVAL` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

--
-- Volcado de datos para la tabla `QRTZ_SCHEDULER_STATE`
--

INSERT INTO `QRTZ_SCHEDULER_STATE` (`SCHED_NAME`, `INSTANCE_NAME`, `LAST_CHECKIN_TIME`, `CHECKIN_INTERVAL`) VALUES
('MetabaseScheduler', 'ced52161c2e11540852009382', 1540914250780, 7500);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_SIMPLE_TRIGGERS`
--

CREATE TABLE `QRTZ_SIMPLE_TRIGGERS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `TRIGGER_NAME` varchar(200) NOT NULL,
  `TRIGGER_GROUP` varchar(200) NOT NULL,
  `REPEAT_COUNT` bigint(20) NOT NULL,
  `REPEAT_INTERVAL` bigint(20) NOT NULL,
  `TIMES_TRIGGERED` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_SIMPROP_TRIGGERS`
--

CREATE TABLE `QRTZ_SIMPROP_TRIGGERS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `TRIGGER_NAME` varchar(200) NOT NULL,
  `TRIGGER_GROUP` varchar(200) NOT NULL,
  `STR_PROP_1` varchar(512) DEFAULT NULL,
  `STR_PROP_2` varchar(512) DEFAULT NULL,
  `STR_PROP_3` varchar(512) DEFAULT NULL,
  `INT_PROP_1` int(11) DEFAULT NULL,
  `INT_PROP_2` int(11) DEFAULT NULL,
  `LONG_PROP_1` bigint(20) DEFAULT NULL,
  `LONG_PROP_2` bigint(20) DEFAULT NULL,
  `DEC_PROP_1` decimal(13,4) DEFAULT NULL,
  `DEC_PROP_2` decimal(13,4) DEFAULT NULL,
  `BOOL_PROP_1` bit(1) DEFAULT NULL,
  `BOOL_PROP_2` bit(1) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `QRTZ_TRIGGERS`
--

CREATE TABLE `QRTZ_TRIGGERS` (
  `SCHED_NAME` varchar(120) NOT NULL,
  `TRIGGER_NAME` varchar(200) NOT NULL,
  `TRIGGER_GROUP` varchar(200) NOT NULL,
  `JOB_NAME` varchar(200) NOT NULL,
  `JOB_GROUP` varchar(200) NOT NULL,
  `DESCRIPTION` varchar(250) DEFAULT NULL,
  `NEXT_FIRE_TIME` bigint(20) DEFAULT NULL,
  `PREV_FIRE_TIME` bigint(20) DEFAULT NULL,
  `PRIORITY` int(11) DEFAULT NULL,
  `TRIGGER_STATE` varchar(16) NOT NULL,
  `TRIGGER_TYPE` varchar(8) NOT NULL,
  `START_TIME` bigint(20) NOT NULL,
  `END_TIME` bigint(20) DEFAULT NULL,
  `CALENDAR_NAME` varchar(200) DEFAULT NULL,
  `MISFIRE_INSTR` smallint(6) DEFAULT NULL,
  `JOB_DATA` blob
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Used for Quartz scheduler.';

--
-- Volcado de datos para la tabla `QRTZ_TRIGGERS`
--

INSERT INTO `QRTZ_TRIGGERS` (`SCHED_NAME`, `TRIGGER_NAME`, `TRIGGER_GROUP`, `JOB_NAME`, `JOB_GROUP`, `DESCRIPTION`, `NEXT_FIRE_TIME`, `PREV_FIRE_TIME`, `PRIORITY`, `TRIGGER_STATE`, `TRIGGER_TYPE`, `START_TIME`, `END_TIME`, `CALENDAR_NAME`, `MISFIRE_INSTR`, `JOB_DATA`) VALUES
('MetabaseScheduler', 'metabase.task.abandonment-emails.trigger', 'DEFAULT', 'metabase.task.abandonment-emails.job', 'DEFAULT', NULL, 1540987200000, 1540907882742, 5, 'WAITING', 'CRON', 1540352383000, 0, NULL, 0, ''),
('MetabaseScheduler', 'metabase.task.anonymous-stats.trigger', 'DEFAULT', 'metabase.task.anonymous-stats.job', 'DEFAULT', NULL, 1540970100000, 1540887343717, 5, 'WAITING', 'CRON', 1540352383000, 0, NULL, 0, ''),
('MetabaseScheduler', 'metabase.task.follow-up-emails.trigger', 'DEFAULT', 'metabase.task.follow-up-emails.job', 'DEFAULT', NULL, 1540987200000, 1540907882759, 5, 'WAITING', 'CRON', 1540352383000, 0, NULL, 0, ''),
('MetabaseScheduler', 'metabase.task.send-pulses.trigger', 'DEFAULT', 'metabase.task.send-pulses.job', 'DEFAULT', NULL, 1540915200000, 1540914008903, 5, 'WAITING', 'CRON', 1540352384000, 0, NULL, 0, ''),
('MetabaseScheduler', 'metabase.task.sync-and-analyze.trigger.1', 'DEFAULT', 'metabase.task.sync-and-analyze.job', 'DEFAULT', 'sync-and-analyze Database 1', 1540914600000, 1540914008913, 5, 'WAITING', 'CRON', 1540852010000, 0, NULL, 1, 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787001737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f4000000000000c7708000000100000000174000564622d6964737200116a6176612e6c616e672e496e746567657212e2a0a4f781873802000149000576616c7565787200106a6176612e6c616e672e4e756d62657286ac951d0b94e08b0200007870000000017800),
('MetabaseScheduler', 'metabase.task.sync-and-analyze.trigger.2', 'DEFAULT', 'metabase.task.sync-and-analyze.job', 'DEFAULT', 'sync-and-analyze Database 2', 1540914600000, 1540914008927, 5, 'WAITING', 'CRON', 1540852010000, 0, NULL, 1, 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787001737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f4000000000000c7708000000100000000174000564622d6964737200116a6176612e6c616e672e496e746567657212e2a0a4f781873802000149000576616c7565787200106a6176612e6c616e672e4e756d62657286ac951d0b94e08b0200007870000000027800),
('MetabaseScheduler', 'metabase.task.sync-and-analyze.trigger.3', 'DEFAULT', 'metabase.task.sync-and-analyze.job', 'DEFAULT', 'sync-and-analyze Database 3', 1540914600000, 1540914008946, 5, 'WAITING', 'CRON', 1540852232000, 0, NULL, 1, 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787001737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f4000000000000c7708000000100000000174000564622d6964737200116a6176612e6c616e672e496e746567657212e2a0a4f781873802000149000576616c7565787200106a6176612e6c616e672e4e756d62657286ac951d0b94e08b0200007870000000037800),
('MetabaseScheduler', 'metabase.task.update-field-values.trigger.1', 'DEFAULT', 'metabase.task.update-field-values.job', 'DEFAULT', 'update-field-values Database 1', 1540947000000, 1540860600000, 5, 'WAITING', 'CRON', 1540852010000, 0, NULL, 1, 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787001737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f4000000000000c7708000000100000000174000564622d6964737200116a6176612e6c616e672e496e746567657212e2a0a4f781873802000149000576616c7565787200106a6176612e6c616e672e4e756d62657286ac951d0b94e08b0200007870000000017800),
('MetabaseScheduler', 'metabase.task.update-field-values.trigger.2', 'DEFAULT', 'metabase.task.update-field-values.job', 'DEFAULT', 'update-field-values Database 2', 1540947000000, 1540860600000, 5, 'WAITING', 'CRON', 1540852010000, 0, NULL, 1, 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787001737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f4000000000000c7708000000100000000174000564622d6964737200116a6176612e6c616e672e496e746567657212e2a0a4f781873802000149000576616c7565787200106a6176612e6c616e672e4e756d62657286ac951d0b94e08b0200007870000000027800),
('MetabaseScheduler', 'metabase.task.update-field-values.trigger.3', 'DEFAULT', 'metabase.task.update-field-values.job', 'DEFAULT', 'update-field-values Database 3', 1540947000000, 1540860600000, 5, 'WAITING', 'CRON', 1540852232000, 0, NULL, 1, 0xaced0005737200156f72672e71756172747a2e4a6f62446174614d61709fb083e8bfa9b0cb020000787200266f72672e71756172747a2e7574696c732e537472696e674b65794469727479466c61674d61708208e8c3fbc55d280200015a0013616c6c6f77735472616e7369656e74446174617872001d6f72672e71756172747a2e7574696c732e4469727479466c61674d617013e62ead28760ace0200025a000564697274794c00036d617074000f4c6a6176612f7574696c2f4d61703b787001737200116a6176612e7574696c2e486173684d61700507dac1c31660d103000246000a6c6f6164466163746f724900097468726573686f6c6478703f4000000000000c7708000000100000000174000564622d6964737200116a6176612e6c616e672e496e746567657212e2a0a4f781873802000149000576616c7565787200106a6176612e6c616e672e4e756d62657286ac951d0b94e08b0200007870000000037800),
('MetabaseScheduler', 'metabase.task.upgrade-checks.trigger', 'DEFAULT', 'metabase.task.upgrade-checks.job', 'DEFAULT', NULL, 1540923300000, 1540887343705, 5, 'WAITING', 'CRON', 1540352383000, 0, NULL, 0, '');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `query`
--

CREATE TABLE `query` (
  `query_hash` binary(32) NOT NULL,
  `average_execution_time` int(11) NOT NULL COMMENT 'Average execution time for the query, round to nearest number of milliseconds. This is updated as a rolling average.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Information (such as average execution time) for different queries that have been previously ran.';

--
-- Volcado de datos para la tabla `query`
--

INSERT INTO `query` (`query_hash`, `average_execution_time`) VALUES
(0x010d95d03dc7f695e67ceb113de47ea958e57b1de692f917b23131de1d5efcac, 3661),
(0x01cbbdcb814e0b90d078d34f2b001215adb3efa09aab2a8749ba3fb8ff495ed5, 2317),
(0x02dc9fca9af73c13e0d89b38be85445dd3fa4c505700e1b9dfa9e09fd47f85ae, 87601),
(0x04ae2e5d9021cef2f612daf5b55f63c7dcd330483b7f613c577ebd71c8e7ed7f, 144545),
(0x05fc8a425d9f90172f4f6c75182744fef82db8d3aa7a5bc2bade594cc558fa76, 3184),
(0x06e7ebabddd31a0562eaa08c852fed31e11d29738812394d9c46aa6326a0d052, 2246),
(0x081e28d4bd17f41ab1438fbe5309907d9ce7d1ca47e0fccf5198eeecfc43a3b1, 13194),
(0x08a560294913f0dc86e742c88d6f33ad254003fb98c0f40808eeb5a31cb5669e, 4233),
(0x0a717b15491f5188fca8df703f90d6f6fd611d428deb97ab28d961762e4c68e6, 3996),
(0x0b2d1e378db365a7e5266a8aa46ea62713f120cea2402c609b30ec532bbb0f92, 1807),
(0x0cbd8c5f32db9d48ee767eb7de1e74bad0f8b4754eb2604e4267ef5bbfbe2729, 1506),
(0x0d6c672319c255726e906ad8739a0a789be216262ef7f18c0c357cc962c04406, 7937),
(0x0eec7c34692c693b6c7e3dfd6253257ffaa1221b6df184deac9e0a932aa6ba5f, 6716),
(0x0f6eae2c1e419fbac8091d5e07e4da35bf46187de30c396ec8f6a2f8fdd7b46c, 37921),
(0x0fb4815424ce7b1e9e832c2bdd6cc910374f26e83927b76237b21bb1c05a0b61, 2368),
(0x10d040d23fa4ab15cdb30d49c79d424719445867441c9c7bd635bcaa67827665, 7289),
(0x10fae8fa43718ec8900c3d84127101313e6b8d266acb2072c3af6593d5e3f0cd, 1945),
(0x16f89aaae60049fd75c1a1ae48cff0ec68013085496f5b49c4a46707b301b4cc, 3735),
(0x17030ef85ac7356b373de7f941aa292126db38bf1edb5602468d5bf2ceffbbad, 2198),
(0x17d535aadc01cce47ad338064d59b43674703f12fa2efeebb8058df50761400b, 3403),
(0x195cd44db245f51e7ed7b901743d501f3e6cfa469bc89d27d7ffa02407848e2b, 2850),
(0x195d60bd0f41f0ab7aed8af840520d0274111a94194ec1de838a44389da45602, 1961),
(0x19a517119109fc3d97061c7d68851dbe3299cbd4e16ca118ab4f4405f02736cd, 2088),
(0x1b63e99edd8606a37b26a2ac10c9d6bb930c6637c834efad9717b5b7988b92c2, 3773),
(0x1c646da191e6c1b1998bce5aa70a9487fb0c7c26e4509cc9c14d235c39bd7523, 22326),
(0x1cb220b78b9a60912cd4d2698013f3a78d405d2976d98f6e6c3684c83c61ea69, 2715),
(0x1d3b8c16a153a1ccc17bbbd43c502fa979bc220c42ee1453edd6856007abbb5b, 5433),
(0x1df18e7310dc94d23cea25f37c70d7bb81d6cf0a45c301255b210b415ac6f501, 1845),
(0x1e469311475d5c23d8948a076799d894b3f4a7f1e14ba7b872cb4d0591125e51, 2714),
(0x2056928200c1f1aa88bebdb1e6e6506de35507ce0f69dd63751ecdec73c88957, 195707),
(0x20bca67aecbe3a6dc92163d598bda67476510bfb6edc9025685b877a7eb7e984, 36339076),
(0x24e1bc243fdc5fa55e6ae9ab1daa5d3bcfc7b8c3087855c0f51327096e1cc388, 243533),
(0x24ecf62d2a3897bacc7bf671a8616bb539de577b8f271972124c899219dbd4a5, 3067),
(0x25ef86f4337cca77ca75fc84b450eaa75915e0f1c1c0b576926ed789dbae7f8c, 3102),
(0x26bfdba67cd7bac0965da902b57325a8ce412e29df7c409656988389dc449dc0, 3292),
(0x2856fa960b390023a01f283546682f67966edbe82d4f564ae7817db0c9f0e08b, 3112),
(0x29a8011489b6fea08e779c801d4f53addb2a91d82f93d61000557a450d1cbcd8, 11028),
(0x2d44db61c4c63ef61ed2b5842c6e2050f3401de46c46d847e1e83e63544638e3, 5746),
(0x2f3c2f1f47d3d4761de1da8b79e6c35473b42a7083351abf78f02c925468c178, 1347),
(0x2fb2864e7800cb384a327a7cb0bda71bac303b50de8f59285c2d88eb5fe6bb7c, 94307),
(0x3043b92a236bd0d23d510d95413d4b25e58726ed5d3594c2bc58cc5d4ee05b75, 2401),
(0x30f04f820c328f21c4e3e9e74917321c2ca824ae03b1e740a038be8db707280c, 2107),
(0x32d711b96d3467c9d5ce3ae40842239efe39f5a4bdc0399b2e82182e41d41b8e, 2037),
(0x35059d9f07bc0c0e7ef9645ce224769ce87528ce4f00bb54b9ffd2a6c70c3508, 2084),
(0x36d9a642a0dc78b1346edc339db4edb66b793a62bc5749fbf959ed9822374b0d, 4194),
(0x37cddfc1e55c7eb399bdd01ca8433147b56c4600a460368a445611d41102f9da, 969),
(0x38b0757ed52632d336a36e70919c0879a145f4d6e6bb124be2754740445d7d71, 1604),
(0x3b92a09ac2f288e0d8038ae0e41dd734b8254c00fb90deedfe8d66fba22d0a1c, 1655),
(0x3ddde5372b0493280c28e6d3e80d064b06b237a24ccf5b2d0b6b443e78b5e6d0, 15640),
(0x40796065373beddb74b0023325cb0e46731aa2baaa6762899157abe6da30d882, 3747),
(0x40ec626beacf5671048e375b6598ed570fc3deb9dc55d79b54649fecb41a2087, 1615),
(0x41a96331f7f712d14441e082fd6523d5a08c9daff8b1ce4d0bee04111977c582, 1615),
(0x41b1abc69baf5f4cca42add42066d57b87cc1f3e5fa84fb4097559f19bb65e4a, 250512),
(0x41b4a89013db4d786dbd27a795db6b706f87ca122db1878ccf21b7b6158de8e8, 1824),
(0x42e75152cdd5b427d450097c36a740dd90b6f230bab6d3f160a6931e935acf1a, 4678),
(0x43b658495a4c711b7184799170e390e046fa99b9665506c0ebdc1ebae41bee97, 2247),
(0x44f2d210942c453eea491dc58e15d5dae85e9eed40fe4e0f90cfe0f109ee3865, 2926),
(0x45b427d7a03a8e851004266d878d8f78832a5fb4046c439e9c266783becd6f91, 2214),
(0x47e1b1fddb45fdd4e2b879bc02d2a1f53059d007518f7885ec6069cbcf62696f, 2115),
(0x4828c8687808f6b771c990fd4e38e70c427a847f9b16a86642d4db4da2b2c941, 4072),
(0x4a14394d9ef7521921ef43fa1effa38d3bbc25671a6ac10a67732dcae2eb8c97, 1907),
(0x4b6a53b6513d850720e34c1bfe05117ccf4f32861dc29d884333f88efc4dae9a, 2126),
(0x4c429ae2f75dc086a308fd27a1a1f7bd5416fcb20d9542933f645a1e726c8de8, 36084),
(0x4f4ed8dfe05e38c4c50e0716601737131b5375b9cc49769cfdfbabf76dae4f51, 5272),
(0x54ada38246263fe5a43acb92c076efe12211a88f0ce54da937efff98709efc9c, 1016),
(0x558fb4bfb95288ebd26164934b76e723ac444b9576bd4934e1427f2e0cee9a58, 668),
(0x5a0ca62fb11cc5b1b8c4af02c02bf312c37316a69f8a4687a12b36faa90dc74b, 1172),
(0x5db9ade08159afe6d8b6c81137cfaf0947d15813c3f3c28d1f3af12bc316689c, 886),
(0x5f0c209a4a518173bb71fb37d54193439b10496931291087009f9656ff74a136, 1763),
(0x60cbbd8c73ff296595189f7f0e70abeab1e5e61e00fe88319fb5274cb9ece538, 5943),
(0x6419da55ebe6a7f928d2f4023ef7cb9c61992ba42ad4804b856b91fc82c620c9, 37263),
(0x68165175b7a9981e10092985442e6da701b936976cf1aac9c42853a74d182c38, 2941),
(0x6a1180680208c6e8d1e64c69803f6b6e5ef22caa30f9a5d0c1c4ee9efd5f629d, 1630),
(0x6a1ccd578e93a88d47754046c4e902f0f60a38d61d1694b06c2d60abfc203036, 315),
(0x6ae22ba5be5c646cf9da6b918f3653cbc10ddea2c834cc67aa0d5ab19e6108f5, 1637),
(0x6b2c0f5a1823a08b5d4b0fd75254f98818e90ae6f8cac46439dce91f73deb8ff, 1154),
(0x6bb77e662bc81bc7620b12cca3776cef466239a51e9db29b23af899e5d4b8829, 321),
(0x6c250e9be60a96e73ddcea6526550bb074f9393bc0ab3bd5460d6d0c283a51a8, 1636),
(0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, 309),
(0x6c5ce31a9f5b07eb108c17e238394513f4b45b456cbeaef6f793b9ce85de7e0e, 2979),
(0x6e8dc551891bc8475aa36a33f3ce50dd09ccb019f4547a30ebe487a7359fc9f0, 199068),
(0x72426436f09dcd97c928d33a9f9dc5e2f3a98f1d2c46f6053258737b412f9da8, 557),
(0x72c6b4d004b391fdb07cc68c58d0702e907fa0c51c02513a92e963835da74aa7, 371),
(0x76e3f6861b438289d4efe86bff7d75e281ffbb526fc5cf54a5638ee0e55fb3de, 278),
(0x78a06af0ff749927a9d09122a29a4d1b8f3d1ba611080c3dae06a83a055484bc, 1582),
(0x79173217d17ef1e654b2e6faa4e83802aea5e023e8787151bd26bf7c26d0e3e3, 5334),
(0x7e3a7565ebd0a7729afe5276e610d69f07ee08175bf42e47e36a7b9ab3549e1e, 1276),
(0x7f123d4809f9ccd89c0d75c2f417850887047f7d12abe421c18e7cfd416eaf02, 2195),
(0x7f241c5c499481dc9d58133e35e920f1a6f9e7f49c28f0b5198310e9df28209b, 6470),
(0x82515959772c5ae234cf60c0cf4cba0462ef25197754439bf64b001aeaaa1635, 282627),
(0x8302c3c25025f34e9316345ac8657c35d869b452ad9c4611458daa14218cc5ab, 3751),
(0x83e135207be39bc66eb35cd30c7eba20cb72089a53d824079d785375d92c88d1, 3012),
(0x84ade7c0acd593e38c5d7567b11749966056d6e411b7e2bae62723e64395e07d, 2688),
(0x8633e0410688849455312f38bfc3062ac33a27e684a3ac0574bfdc122a26afe5, 5089),
(0x8684a55e1c6cf6bb2620d22c4f824e8e8a20bf720bfe13c741100ac34b323e27, 3585),
(0x87e3aa38fa84e5d6c6dcc37b0e97f158dae2b2761f427defc4a0577a5432cf93, 742),
(0x8809590c61b1366b1d65b5c62e7dd018303ad5c738659fc3648cbbc115674cce, 553),
(0x88238972e185a49b3c94736fb5ce9d218a9eebcee5e6a862a49e629879ea54a6, 2887),
(0x88251d8df8be47c8a51f405205c46a22a9ab2c1cf10a9598444940536313f851, 3490),
(0x8899e3717c2f071198835f91458f0040380172a6db77ff5728119c71d0e2db94, 606),
(0x8a256cc222aec42a59bae058da92526d5d205cdb0408216e08b0ada01d02edd0, 4079),
(0x8a2b417c9ddf43e413f18e0c9be7937aac8cca2bcaa7414da8953acfc568cec9, 3042),
(0x8a318fe351618c0f1c192f29ab2056f82c767e1b2bd118a00c0e9045d9ed0252, 2162),
(0x8a4da8ce4e36baf9940fc750da0cb7f4a83e34cf43428db94cd6eb533aa85521, 26481),
(0x8c93918056a02e2ce5178688b607b06ed15ed7f18c0a5a23923e8581ff91f240, 3435),
(0x8ce36f723c8db3cd34b3a9e0529935b868a98e73bcea0d47c2dbda4870809e6f, 1076),
(0x8fd409dcfe4cf51f8082f7aef7fd130c339bb5dfe9622c71e8ea176f66fdd2d1, 6075),
(0x94223cc1aa4942333eef6353b5b3674878163820f1e72ef8f7c9332d9b37e5d7, 570),
(0x960183e8b68f058ff3884281f0f4c76e28f1d48293dc0d7748fd830608e4c9e8, 1650),
(0x97a899d145595caa07935b1fc78ccd82fd954ecacbeaea9acbb0bbbe399bc371, 2020),
(0x990234efd6bf1c0744ed777528a92d9d5e7b7a718c50c95c64554fdc2c8b645b, 1821),
(0x9a66698b0e4b9d299f9222bbe5cea1dd0ece0c7f82707d2051f7f2ceb482ba8f, 2038),
(0x9ac9827f6390ac9c33ada25a2ea174bb9bb5955ec8127b5efcb3d7fcfa9f75a4, 1243),
(0x9c7cb1ea057d63d6516aeb44e1572eef80dbfdfc3a045980f564d46cacd098b2, 4157),
(0x9de8c63e5c78318d07378773d5e9b3002802ea94470cfa4b63a0759136f74fa1, 3833),
(0x9dfe45c1d3c38ab5087b0b9ff33b373533e588af8d21b2ca2f774c3b4bcda1c4, 6848),
(0x9f5f10e0fea41d90c1ff1993999a00c78bd49de7b0821dedf9a823e55ad5da97, 4259),
(0x9f939423e6d06c6ab12b2a93a2517d4616aa532e781dbaeec593197a426c3083, 1625),
(0xa14682d5864065eb66c6d5545461629c43ca7e770ba46cfa219286045e5ba1de, 10009),
(0xa2e648b580370c4e2c88473d39ab15eb3a62b3e0adaba31956887ba62276e4a3, 1362),
(0xa3330988569eb75c74802922260fdd7927a6621f23c306f57ced571ab9b5933a, 39376),
(0xa3f499137761f2b30cfb32b10355c5b9a65c5f82a758a09c644b6c6a44091dcd, 6090),
(0xa4a3e55b20a408bfdd890cc5e6eeade312d5a5a9b04b2b9a7175256e2c577178, 1459),
(0xa50ec63dd7819bd7dc97d964359d9aabfd189931818c4bc0946890d1843e7ae0, 833),
(0xa5975d511440e7e1aedbe2e851e1ea2658795da2f2a78460053447d78a048ee6, 1956),
(0xa62f9420d9af6061559884078ee8d6793a70d334bf3f26cbb859f1fdf21d4ce4, 486),
(0xa95bed3060de6297f837a77e18764d86d2134d9c7dfbfed9882ffd0adba8f181, 3327),
(0xa992ef9126c9e47bacd274baaeaf2561cf373f2951c39068ca8f2124f5418450, 2208),
(0xa9b4c2404d60d636187e8ef56ce04ea5fad958c54fc51474ef97844d2b5a7f37, 2494),
(0xaa56a24da5fee9f92cfeb7c0988ba87b559e233e18c3a5da30d477feba2a0583, 2392),
(0xaabb649207e619902dc3a6813fac49530d32ddd0ffee7478a3fff2c74eb807b7, 3755),
(0xace9e93450fae941da68cc77473fbfde6f275fa87c1ddf26cb24cc3f4ed4260c, 5356),
(0xadef7ab1840e0893614e46f244719fed2162e16da84b67152747b08c0f4a9ffa, 2686),
(0xafbd4a9ff82622ec7d81cc075a0215cf555dbe4c483a85560a1a3bf922287ac3, 2598),
(0xb27552c3d7e7cc7903ba8a033175ef30888f8783628d5bc89bc2b9230ecf588e, 22857),
(0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, 720),
(0xb5a2e74336ddc3e0df8edfdd4544596616c3f83c44bfcca2b0f987693259c673, 2720),
(0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, 304),
(0xb8299d0aff3cf423287f7ffe7ce3a128a88bc0943cdfa3ec8f3714ffb065fc3b, 779),
(0xb8a090f632a9a6ea6971cf2e5352b51411fe22a3c6a21da659ca162460e57e5f, 1113),
(0xb8b6e5cc648f9997d0ff4afb5b69001e29b969b862333142824663d29f0e53a5, 2363),
(0xbb29808596d751c783d7fb90d8e4abfb49cb4a80ad13eeef9fcbcfd3e5766d3f, 3000),
(0xbbb5ee00f7e8a9611d83b2417a6cc9af5fbe3ddfdd98cc2283ece305fcf22b2c, 3756),
(0xbd47a5014313e47a7fcffc3018b20a586079e78bfb68b34e86abbcd736388ac2, 1422),
(0xbdfd2decdcb391c6335a126137e015e52abb5888eaf0775ece4d47e3d70fd213, 2950),
(0xbf31e8c0d676c1e7a6dc902b7a7d68440001ef3bdc90a3fcbabb84800a402860, 1893),
(0xc0aadf0ede474b36f42fae773709df8d9fc03ad2b5a48f0b041ff1109e0c1217, 23756),
(0xc1dfc6ea1e9d8267a00925ce303541516f3e3739ee5b84ab274ba14bca80c7e3, 2533),
(0xc2f97c8a2e1a018a43d286e632d220c92486399e89f15cc25c9dc57f645073dc, 2933),
(0xc3dc648f3d9c30b06348e151154fa36c0aa6504ebe4c441a882b5421bb29b51e, 35496),
(0xc6d1a22d8fdd3c93741c1fa257edc63f92f0dcb70f219c6c0cd592de7bc83537, 1611),
(0xcc7b354cb048010d1abd72444422a2cb3ca12766289ab01b14cd1206727c6ece, 14899),
(0xcf532bcbb0e2471ef3514dcf5f6fb8755e993ef3403a78ee5fe323adc73e895b, 893),
(0xcff9e6032fe6ed85ea6c79c028c92906a5955ccb0bdbfa3a482acf3504867d68, 1345),
(0xd09533c1c20f510b7ccdcc66a32959c1ea2cc2d189e0c11f49c6a6aac894b4e8, 2388),
(0xd113dd0617f6bb41279347135e0fa9a4f2a457c28d9cab6fc5d3f893a5f353bd, 4104),
(0xd18b3ed5959b9727147623499ac7f36b29c0571eecab5bee3143193ebb9abfa7, 671),
(0xd1bd306eb7857e3712f9f8602e4f753046fd4cebc3beef84d8e625de6a63ddfa, 11681),
(0xd2228872d71c1a284c714154fe72dd940bcf31fdde1a523b021ed96fbd3494c0, 6035),
(0xd27db044a5d8cef1ba22d168644210248ec6d6dad5287534fcbe6ae87a74321d, 1466),
(0xd2893e4332eab6dd3f2f97deab3df94dcf15ef672b3f152cbd3023b4e179d6ba, 2442),
(0xd3e59e499fdd9a94fab5811f4204bed0cf65a04dee6701f8d0f9af342d0550a8, 7183),
(0xd6d0b5f2280a5a61c1fe471800f04ff41fcdfb5a076e3bb75f05549016da051e, 1712),
(0xd6d4051d09371800c7de8742f5a941b83e86e532f0e221058d800a659ce66f16, 1009),
(0xd734f0ed2a3a3e466c1d4d3c9df06b48e7de3d51ee3f5619f745bcddb3ea9154, 5243),
(0xd7981def660b44069651bc520e8ef27c24b626031acc0585904dbc7a0b118b85, 11089),
(0xd7c1e241f705fd7be5b433e87ff03766d588ba4f5a1554f4d437621203fb0673, 2422),
(0xd8edf3abc280f12d0c3b02f197dfc85be27dcb656d57e624da04c6afacd77813, 4092),
(0xdc888b2ac954dec97281e9dde84845f8c1e9e9abad2586c49479dfeaa729e470, 3337),
(0xde8f8c87742c9a51bc968c22f55498770c7e02de8e393cbb2a7390bd03e8fa91, 4734),
(0xdf9e07224759fdd6436f581da23713a20bd5808a89c1d4e1c17223f07de946d2, 2059),
(0xdfb4913fbdbfc1ba43760b2689880f09d66043b6e3aa9b6a3caf00fa722bea1d, 2106),
(0xe0320a2653eeb44c85f344c4246c2bd8131c78446bf36a1b56c4a10e8f0011d3, 4264),
(0xe03cf76773ec0f2a23eab9dbb2f4df3057b2e6ddb879f149e918ffecedefe1f8, 7946),
(0xe093adec4d98ce8a328c9e5a153292fb37036ba95cab16fa18eab56815a3ad78, 410),
(0xe0b21b2553cd0b0860c5edf85f1df513db8e3c3e4264056077a0fc4debd97aeb, 35483),
(0xe0eaa8b6cf3f96d6e3e7ddc5ea32ed5cbbd01ac8848cd490773a2c7cead8fdc9, 1366),
(0xe2bc74d5c98417a7b912ac24b79b876c79b0736b47084dabb55fea770f1aa07e, 1488),
(0xe2ef901e77ec1b2ff78f4d4fc396a149434886f7ae1b4933aaba0419eda2ec01, 3123),
(0xe3ae68fb758057bc80cbeaa93e853bc01bd04a9a4e264653c2612307951492b2, 2356),
(0xe4a9f37f580f521726dae127b9f0c93754d194b69168ab92b598257ef7046395, 1369),
(0xe4edce3d94f08cd8020c9745563960ca8f1cf7047ed7e5fd570b313b8ad2711e, 6723),
(0xe542a4af8a7d0e8a95dd7bd72096f01a2aea1d06875bba54a573a6a156a63edd, 1040),
(0xe57d4df5aacbf9630ca67ab0e4e6f16602e8b1b48f4f2c8e1fa83e484f776682, 203578),
(0xe9066449848a7510223e796fd00fed8294625f601fe8b609bb6b7742d3f041c0, 1366),
(0xe90a99b8952e75dbbb4934a712a0c437aeb0e464960fb258df34db5a3b4e5aa0, 2798),
(0xe939063ca54dd106777712b34bda4debcb84a3c513504c27eb045d9df80fbaa5, 1847),
(0xe9de29370bc0d66fdaff8ed96f5c1abe3c9e879157f905711a919ed71bebab37, 1385),
(0xeba5f4dd75d85c7f29542c593b0bce01080ba85424ffe5336a97f30632b8d408, 4024),
(0xec4083aa44cc89581d3593014cde035060e511822f1a13d63355b6da3e86efb9, 1655),
(0xf02baa448c6250471e01f0b58743a47933395441c19a7bf49da305f5e0de609c, 39359),
(0xf03260e12b31be778fe08f8c7cb46a4cd485ae2e061dc7ff9587b930d1188acc, 2851),
(0xf04dbd119bc4cbab3e9e6ba47fb5e6f6c1bb4046cb9bedd5d5d9d55d6e37b704, 1778),
(0xf0f3a7b2528a53d6fb967a1862ab31d9b2605541916ef1c923f77f98a52242fe, 644),
(0xf318318c35078e4245ecbd7fa7a1b9779fd545ea16aaf801de43816379c8b006, 3646),
(0xf4deb69c9ce4ff30869c57219767c9b8ae2914a3ca9d7b8e383ccacf99baabb2, 1951),
(0xf587872405a31ee7d4f43eb7540c3e77101efeec85196831ae2e3a758ed6cf94, 1876),
(0xf5b919f5f9a259deaa1719daed54ee157be2c02d500c31af2b7c03646c3878a3, 2224),
(0xf87f47e6a5dbe30839d6be8794a627e5fe49828c86de9d9e63a4fe17d9ab27ac, 1971),
(0xf988ac33f02310f93bca18b3f3c67ad450b8f5dac6a3bbc9bb2ab516e001a0b8, 1619),
(0xfa3f6606a90800b079efd410f05c63b828716ca5c0a4302f2f5d96be7415a386, 1767),
(0xfb4fd0df0e74af677eb77186ab87b37c212590bffb6767c50500c9ef7cc564ff, 2591),
(0xfca0f1566ad77eab9e2510dcc98ac69e702820694f1ac68784534af7f3499346, 4067),
(0xfd674a0e65bb5241786b64e18d090ba71232d735ce6512cb4025105c6381e686, 7735),
(0xfe4e1a908231f231de4d61f06c35d0bacd49403f155358f7f530731e99c72724, 5587);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `query_cache`
--

CREATE TABLE `query_cache` (
  `query_hash` binary(32) NOT NULL,
  `updated_at` datetime NOT NULL COMMENT 'The timestamp of when these query results were last refreshed.',
  `results` blob NOT NULL COMMENT 'Cached, compressed results of running the query with the given hash.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='Cached results of queries are stored here when using the DB-based query cache.';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `query_execution`
--

CREATE TABLE `query_execution` (
  `id` int(11) NOT NULL,
  `hash` binary(32) NOT NULL COMMENT 'The hash of the query dictionary. This is a 256-bit SHA3 hash of the query.',
  `started_at` datetime NOT NULL COMMENT 'Timestamp of when this query started running.',
  `running_time` int(11) NOT NULL COMMENT 'The time, in milliseconds, this query took to complete.',
  `result_rows` int(11) NOT NULL COMMENT 'Number of rows in the query results.',
  `native` bit(1) NOT NULL COMMENT 'Whether the query was a native query, as opposed to an MBQL one (e.g., created with the GUI).',
  `context` varchar(32) DEFAULT NULL COMMENT 'Short string specifying how this query was executed, e.g. in a Dashboard or Pulse.',
  `error` text COMMENT 'Error message returned by failed query, if any.',
  `executor_id` int(11) DEFAULT NULL COMMENT 'The ID of the User who triggered this query execution, if any.',
  `card_id` int(11) DEFAULT NULL COMMENT 'The ID of the Card (Question) associated with this query execution, if any.',
  `dashboard_id` int(11) DEFAULT NULL COMMENT 'The ID of the Dashboard associated with this query execution, if any.',
  `pulse_id` int(11) DEFAULT NULL COMMENT 'The ID of the Pulse associated with this query execution, if any.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COMMENT='A log of executed queries, used for calculating historic execution times, auditing, and other purposes.';

--
-- Volcado de datos para la tabla `query_execution`
--

INSERT INTO `query_execution` (`id`, `hash`, `started_at`, `running_time`, `result_rows`, `native`, `context`, `error`, `executor_id`, `card_id`, `dashboard_id`, `pulse_id`) VALUES
(1, 0x76e3f6861b438289d4efe86bff7d75e281ffbb526fc5cf54a5638ee0e55fb3de, '2018-10-24 04:20:53', 305, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(2, 0x76e3f6861b438289d4efe86bff7d75e281ffbb526fc5cf54a5638ee0e55fb3de, '2018-10-24 04:52:54', 112, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(3, 0x76e3f6861b438289d4efe86bff7d75e281ffbb526fc5cf54a5638ee0e55fb3de, '2018-10-24 04:52:54', 209, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(4, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-24 04:55:15', 200, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(5, 0x6a1ccd578e93a88d47754046c4e902f0f60a38d61d1694b06c2d60abfc203036, '2018-10-24 04:55:46', 339, 225, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(6, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 04:56:00', 972, 225, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(7, 0x558fb4bfb95288ebd26164934b76e723ac444b9576bd4934e1427f2e0cee9a58, '2018-10-24 04:59:05', 194, 1, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(8, 0x3043b92a236bd0d23d510d95413d4b25e58726ed5d3594c2bc58cc5d4ee05b75, '2018-10-24 04:59:06', 2382, 15, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(9, 0xafbd4a9ff82622ec7d81cc075a0215cf555dbe4c483a85560a1a3bf922287ac3, '2018-10-24 04:59:06', 2594, 82, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(10, 0x4b6a53b6513d850720e34c1bfe05117ccf4f32861dc29d884333f88efc4dae9a, '2018-10-24 04:59:06', 2233, 35, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(11, 0xadef7ab1840e0893614e46f244719fed2162e16da84b67152747b08c0f4a9ffa, '2018-10-24 04:59:06', 2684, 7, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(12, 0x8a2b417c9ddf43e413f18e0c9be7937aac8cca2bcaa7414da8953acfc568cec9, '2018-10-24 04:59:05', 3065, 3, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(13, 0x25ef86f4337cca77ca75fc84b450eaa75915e0f1c1c0b576926ed789dbae7f8c, '2018-10-24 04:59:06', 3133, 11, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(14, 0x0a717b15491f5188fca8df703f90d6f6fd611d428deb97ab28d961762e4c68e6, '2018-10-24 04:59:08', 3558, 10000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(15, 0x4828c8687808f6b771c990fd4e38e70c427a847f9b16a86642d4db4da2b2c941, '2018-10-24 04:59:08', 3662, 10000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(16, 0xfca0f1566ad77eab9e2510dcc98ac69e702820694f1ac68784534af7f3499346, '2018-10-24 04:59:08', 3654, 10000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(17, 0xe0320a2653eeb44c85f344c4246c2bd8131c78446bf36a1b56c4a10e8f0011d3, '2018-10-24 04:59:08', 3870, 10000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(18, 0x558fb4bfb95288ebd26164934b76e723ac444b9576bd4934e1427f2e0cee9a58, '2018-10-24 04:59:56', 156, 1, b'0', 'question', NULL, 1, 2, NULL, NULL),
(19, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 05:00:03', 176, 225, b'0', 'question', NULL, 1, 1, NULL, NULL),
(20, 0x558fb4bfb95288ebd26164934b76e723ac444b9576bd4934e1427f2e0cee9a58, '2018-10-24 05:00:24', 91, 1, b'0', 'question', NULL, 1, 2, NULL, NULL),
(21, 0x558fb4bfb95288ebd26164934b76e723ac444b9576bd4934e1427f2e0cee9a58, '2018-10-24 05:00:39', 109, 1, b'0', 'question', NULL, 1, 2, NULL, NULL),
(22, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 05:00:48', 218, 225, b'0', 'question', NULL, 1, 1, NULL, NULL),
(23, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-24 05:01:20', 249, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(24, 0x6a1ccd578e93a88d47754046c4e902f0f60a38d61d1694b06c2d60abfc203036, '2018-10-24 05:01:26', 101, 225, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(25, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 05:01:32', 283, 225, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(26, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 05:01:56', 292, 225, b'0', 'question', NULL, 1, 1, NULL, NULL),
(27, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 05:01:56', 196, 225, b'0', 'question', NULL, 1, 3, NULL, NULL),
(28, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-24 05:02:23', 200, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(29, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-24 05:02:58', 113, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(30, 0xb8a090f632a9a6ea6971cf2e5352b51411fe22a3c6a21da659ca162460e57e5f, '2018-10-24 05:03:26', 720, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(31, 0xb8a090f632a9a6ea6971cf2e5352b51411fe22a3c6a21da659ca162460e57e5f, '2018-10-24 05:04:06', 588, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(32, 0x72c6b4d004b391fdb07cc68c58d0702e907fa0c51c02513a92e963835da74aa7, '2018-10-24 05:04:10', 391, 7, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(33, 0x72c6b4d004b391fdb07cc68c58d0702e907fa0c51c02513a92e963835da74aa7, '2018-10-24 05:04:12', 194, 7, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(34, 0x8899e3717c2f071198835f91458f0040380172a6db77ff5728119c71d0e2db94, '2018-10-24 05:04:15', 606, 116, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(35, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-24 05:04:50', 116, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(36, 0xa2e648b580370c4e2c88473d39ab15eb3a62b3e0adaba31956887ba62276e4a3, '2018-10-24 05:05:07', 1389, 72, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(37, 0xfb4fd0df0e74af677eb77186ab87b37c212590bffb6767c50500c9ef7cc564ff, '2018-10-24 05:05:07', 1710, 6625, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(38, 0x6c5ce31a9f5b07eb108c17e238394513f4b45b456cbeaef6f793b9ce85de7e0e, '2018-10-24 05:05:07', 2893, 430, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(39, 0x88238972e185a49b3c94736fb5ce9d218a9eebcee5e6a862a49e629879ea54a6, '2018-10-24 05:05:07', 3020, 3986, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(40, 0x9dfe45c1d3c38ab5087b0b9ff33b373533e588af8d21b2ca2f774c3b4bcda1c4, '2018-10-24 05:05:07', 5230, 23081, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(41, 0x195d60bd0f41f0ab7aed8af840520d0274111a94194ec1de838a44389da45602, '2018-10-24 05:05:11', 1577, 179, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(42, 0x97a899d145595caa07935b1fc78ccd82fd954ecacbeaea9acbb0bbbe399bc371, '2018-10-24 05:05:11', 1647, 21, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(43, 0x06e7ebabddd31a0562eaa08c852fed31e11d29738812394d9c46aa6326a0d052, '2018-10-24 05:05:11', 1941, 45, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(44, 0xd09533c1c20f510b7ccdcc66a32959c1ea2cc2d189e0c11f49c6a6aac894b4e8, '2018-10-24 05:05:11', 2101, 119, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(45, 0xb5a2e74336ddc3e0df8edfdd4544596616c3f83c44bfcca2b0f987693259c673, '2018-10-24 05:05:13', 2407, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(46, 0x84ade7c0acd593e38c5d7567b11749966056d6e411b7e2bae62723e64395e07d, '2018-10-24 05:05:13', 2372, 44, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(47, 0x8c93918056a02e2ce5178688b607b06ed15ed7f18c0a5a23923e8581ff91f240, '2018-10-24 05:05:13', 3078, 35, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(48, 0x05fc8a425d9f90172f4f6c75182744fef82db8d3aa7a5bc2bade594cc558fa76, '2018-10-24 05:05:13', 3027, 955, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(49, 0xf03260e12b31be778fe08f8c7cb46a4cd485ae2e061dc7ff9587b930d1188acc, '2018-10-24 05:05:14', 2634, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(50, 0xf5b919f5f9a259deaa1719daed54ee157be2c02d500c31af2b7c03646c3878a3, '2018-10-24 05:05:16', 1539, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(51, 0xe3ae68fb758057bc80cbeaa93e853bc01bd04a9a4e264653c2612307951492b2, '2018-10-24 05:05:16', 1688, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(52, 0x01cbbdcb814e0b90d078d34f2b001215adb3efa09aab2a8749ba3fb8ff495ed5, '2018-10-24 05:05:16', 1716, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(53, 0x32d711b96d3467c9d5ce3ae40842239efe39f5a4bdc0399b2e82182e41d41b8e, '2018-10-24 05:05:16', 1863, 1, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(54, 0x960183e8b68f058ff3884281f0f4c76e28f1d48293dc0d7748fd830608e4c9e8, '2018-10-24 05:05:16', 1357, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(55, 0x5a0ca62fb11cc5b1b8c4af02c02bf312c37316a69f8a4687a12b36faa90dc74b, '2018-10-24 05:05:18', 1172, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(56, 0x3b92a09ac2f288e0d8038ae0e41dd734b8254c00fb90deedfe8d66fba22d0a1c, '2018-10-24 05:05:18', 1655, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(57, 0x9de8c63e5c78318d07378773d5e9b3002802ea94470cfa4b63a0759136f74fa1, '2018-10-24 05:05:18', 3833, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(58, 0x40796065373beddb74b0023325cb0e46731aa2baaa6762899157abe6da30d882, '2018-10-24 05:05:18', 3747, 161, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(59, 0xbb29808596d751c783d7fb90d8e4abfb49cb4a80ad13eeef9fcbcfd3e5766d3f, '2018-10-24 05:05:22', 3000, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(60, 0xa95bed3060de6297f837a77e18764d86d2134d9c7dfbfed9882ffd0adba8f181, '2018-10-24 05:05:23', 3327, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(61, 0x1d3b8c16a153a1ccc17bbbd43c502fa979bc220c42ee1453edd6856007abbb5b, '2018-10-24 05:05:23', 5433, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(62, 0x2d44db61c4c63ef61ed2b5842c6e2050f3401de46c46d847e1e83e63544638e3, '2018-10-24 05:05:25', 5746, 1386, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(63, 0xd7c1e241f705fd7be5b433e87ff03766d588ba4f5a1554f4d437621203fb0673, '2018-10-24 05:05:29', 2422, 18, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(64, 0xb8a090f632a9a6ea6971cf2e5352b51411fe22a3c6a21da659ca162460e57e5f, '2018-10-24 05:07:03', 3895, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(65, 0x558fb4bfb95288ebd26164934b76e723ac444b9576bd4934e1427f2e0cee9a58, '2018-10-24 21:32:41', 1917, 1, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(66, 0xadef7ab1840e0893614e46f244719fed2162e16da84b67152747b08c0f4a9ffa, '2018-10-24 21:32:41', 2699, 7, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(67, 0xafbd4a9ff82622ec7d81cc075a0215cf555dbe4c483a85560a1a3bf922287ac3, '2018-10-24 21:32:41', 2634, 82, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(68, 0x3043b92a236bd0d23d510d95413d4b25e58726ed5d3594c2bc58cc5d4ee05b75, '2018-10-24 21:32:41', 2575, 15, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(69, 0x25ef86f4337cca77ca75fc84b450eaa75915e0f1c1c0b576926ed789dbae7f8c, '2018-10-24 21:32:41', 2818, 11, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(70, 0x8a2b417c9ddf43e413f18e0c9be7937aac8cca2bcaa7414da8953acfc568cec9, '2018-10-24 21:32:41', 2833, 3, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(71, 0x4b6a53b6513d850720e34c1bfe05117ccf4f32861dc29d884333f88efc4dae9a, '2018-10-24 21:32:43', 1167, 35, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(72, 0x4828c8687808f6b771c990fd4e38e70c427a847f9b16a86642d4db4da2b2c941, '2018-10-24 21:32:45', 7761, 10000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(73, 0xfca0f1566ad77eab9e2510dcc98ac69e702820694f1ac68784534af7f3499346, '2018-10-24 21:32:45', 7780, 10000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(74, 0xe0320a2653eeb44c85f344c4246c2bd8131c78446bf36a1b56c4a10e8f0011d3, '2018-10-24 21:32:45', 7814, 10000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(75, 0x0a717b15491f5188fca8df703f90d6f6fd611d428deb97ab28d961762e4c68e6, '2018-10-24 21:32:45', 7935, 10000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(76, 0xe093adec4d98ce8a328c9e5a153292fb37036ba95cab16fa18eab56815a3ad78, '2018-10-24 21:33:43', 410, 225, b'0', 'ad-hoc', NULL, 1, 3, NULL, NULL),
(77, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:33:52', 327, 225, b'0', 'question', NULL, 1, 3, NULL, NULL),
(78, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:33:52', 367, 225, b'0', 'question', NULL, 1, 1, NULL, NULL),
(79, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:35:09', 214, 225, b'0', 'question', NULL, 1, 1, NULL, NULL),
(80, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:35:09', 277, 225, b'0', 'question', NULL, 1, 3, NULL, NULL),
(81, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:35:31', 620, 225, b'0', 'question', NULL, 1, 1, NULL, NULL),
(82, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:35:31', 617, 225, b'0', 'question', NULL, 1, 3, NULL, NULL),
(83, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:35:37', 145, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(84, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:35:37', 204, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(85, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:39:31', 277, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(86, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:39:31', 278, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(87, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:40:18', 381, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(88, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:40:18', 463, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(89, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:41:24', 423, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(90, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:41:24', 480, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(91, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:41:52', 164, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(92, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:41:52', 196, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(93, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:42:15', 307, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(94, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:42:15', 357, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(95, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:43:20', 488, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(96, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:43:20', 647, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(97, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:43:59', 259, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(98, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:43:59', 280, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(99, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:48:10', 309, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(100, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:48:10', 368, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(101, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:49:32', 568, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(102, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:49:32', 659, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(103, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:50:42', 440, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(104, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:50:42', 475, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(105, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:51:29', 901, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(106, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:51:29', 1025, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(107, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:51:49', 633, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(108, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:51:49', 680, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(109, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:54:33', 563, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(110, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:54:33', 549, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(111, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:56:39', 217, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(112, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:56:39', 221, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(113, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:57:03', 304, 225, b'0', 'question', NULL, 1, 1, NULL, NULL),
(114, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 21:57:03', 339, 225, b'0', 'question', NULL, 1, 3, NULL, NULL),
(115, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-24 21:57:10', 450, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(116, 0xb8a090f632a9a6ea6971cf2e5352b51411fe22a3c6a21da659ca162460e57e5f, '2018-10-24 21:57:23', 1897, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(117, 0xa50ec63dd7819bd7dc97d964359d9aabfd189931818c4bc0946890d1843e7ae0, '2018-10-24 21:57:37', 950, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(118, 0xa50ec63dd7819bd7dc97d964359d9aabfd189931818c4bc0946890d1843e7ae0, '2018-10-24 21:58:17', 591, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(119, 0xf0f3a7b2528a53d6fb967a1862ab31d9b2605541916ef1c923f77f98a52242fe, '2018-10-24 21:58:22', 644, 0, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(120, 0xa50ec63dd7819bd7dc97d964359d9aabfd189931818c4bc0946890d1843e7ae0, '2018-10-24 21:58:25', 595, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(121, 0x6bb77e662bc81bc7620b12cca3776cef466239a51e9db29b23af899e5d4b8829, '2018-10-24 21:58:28', 321, 0, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(122, 0xa50ec63dd7819bd7dc97d964359d9aabfd189931818c4bc0946890d1843e7ae0, '2018-10-24 21:58:31', 672, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(123, 0xa50ec63dd7819bd7dc97d964359d9aabfd189931818c4bc0946890d1843e7ae0, '2018-10-24 21:59:16', 584, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(124, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-24 21:59:47', 398, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(125, 0xb8299d0aff3cf423287f7ffe7ce3a128a88bc0943cdfa3ec8f3714ffb065fc3b, '2018-10-24 21:59:54', 779, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(126, 0xd6d4051d09371800c7de8742f5a941b83e86e532f0e221058d800a659ce66f16, '2018-10-24 21:59:54', 1009, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(127, 0x6b2c0f5a1823a08b5d4b0fd75254f98818e90ae6f8cac46439dce91f73deb8ff, '2018-10-24 21:59:54', 1154, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(128, 0xe9066449848a7510223e796fd00fed8294625f601fe8b609bb6b7742d3f041c0, '2018-10-24 21:59:58', 1366, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(129, 0xc6d1a22d8fdd3c93741c1fa257edc63f92f0dcb70f219c6c0cd592de7bc83537, '2018-10-24 21:59:58', 1611, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(130, 0xf587872405a31ee7d4f43eb7540c3e77101efeec85196831ae2e3a758ed6cf94, '2018-10-24 21:59:58', 1876, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(131, 0x4a14394d9ef7521921ef43fa1effa38d3bbc25671a6ac10a67732dcae2eb8c97, '2018-10-24 21:59:58', 1907, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(132, 0xdf9e07224759fdd6436f581da23713a20bd5808a89c1d4e1c17223f07de946d2, '2018-10-24 21:59:58', 2059, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(133, 0xdfb4913fbdbfc1ba43760b2689880f09d66043b6e3aa9b6a3caf00fa722bea1d, '2018-10-24 21:59:58', 2106, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(134, 0x6ae22ba5be5c646cf9da6b918f3653cbc10ddea2c834cc67aa0d5ab19e6108f5, '2018-10-24 22:00:00', 1637, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(135, 0x990234efd6bf1c0744ed777528a92d9d5e7b7a718c50c95c64554fdc2c8b645b, '2018-10-24 22:00:00', 1821, 308, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(136, 0x43b658495a4c711b7184799170e390e046fa99b9665506c0ebdc1ebae41bee97, '2018-10-24 22:00:01', 2247, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(137, 0x47e1b1fddb45fdd4e2b879bc02d2a1f53059d007518f7885ec6069cbcf62696f, '2018-10-24 22:00:01', 2115, 724, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(138, 0xe0eaa8b6cf3f96d6e3e7ddc5ea32ed5cbbd01ac8848cd490773a2c7cead8fdc9, '2018-10-24 22:00:02', 1366, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(139, 0x78a06af0ff749927a9d09122a29a4d1b8f3d1ba611080c3dae06a83a055484bc, '2018-10-24 22:00:03', 1582, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(140, 0xe90a99b8952e75dbbb4934a712a0c437aeb0e464960fb258df34db5a3b4e5aa0, '2018-10-24 22:00:03', 2798, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(141, 0x1cb220b78b9a60912cd4d2698013f3a78d405d2976d98f6e6c3684c83c61ea69, '2018-10-24 22:00:03', 2715, 169, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(142, 0x9f939423e6d06c6ab12b2a93a2517d4616aa532e781dbaeec593197a426c3083, '2018-10-24 22:00:05', 1625, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(143, 0x2856fa960b390023a01f283546682f67966edbe82d4f564ae7817db0c9f0e08b, '2018-10-24 22:00:04', 3112, 1091, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(144, 0xe4a9f37f580f521726dae127b9f0c93754d194b69168ab92b598257ef7046395, '2018-10-24 22:00:06', 1369, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(145, 0x88251d8df8be47c8a51f405205c46a22a9ab2c1cf10a9598444940536313f851, '2018-10-24 22:00:07', 3490, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(146, 0x9c7cb1ea057d63d6516aeb44e1572eef80dbfdfc3a045980f564d46cacd098b2, '2018-10-24 22:00:06', 4157, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(147, 0x29a8011489b6fea08e779c801d4f53addb2a91d82f93d61000557a450d1cbcd8, '2018-10-24 22:00:00', 11028, 26875, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(148, 0x16f89aaae60049fd75c1a1ae48cff0ec68013085496f5b49c4a46707b301b4cc, '2018-10-24 22:00:07', 3735, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(149, 0x8684a55e1c6cf6bb2620d22c4f824e8e8a20bf720bfe13c741100ac34b323e27, '2018-10-24 22:00:08', 3585, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(150, 0xe9de29370bc0d66fdaff8ed96f5c1abe3c9e879157f905711a919ed71bebab37, '2018-10-24 22:00:10', 1385, 76, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(151, 0x38b0757ed52632d336a36e70919c0879a145f4d6e6bb124be2754740445d7d71, '2018-10-24 22:00:10', 1604, 18, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(152, 0xa4a3e55b20a408bfdd890cc5e6eeade312d5a5a9b04b2b9a7175256e2c577178, '2018-10-24 22:00:11', 1459, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(153, 0xa2e648b580370c4e2c88473d39ab15eb3a62b3e0adaba31956887ba62276e4a3, '2018-10-24 22:00:13', 1117, 72, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(154, 0x88238972e185a49b3c94736fb5ce9d218a9eebcee5e6a862a49e629879ea54a6, '2018-10-24 22:00:12', 1688, 3986, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(155, 0x6c5ce31a9f5b07eb108c17e238394513f4b45b456cbeaef6f793b9ce85de7e0e, '2018-10-24 22:00:14', 3750, 430, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(156, 0x195d60bd0f41f0ab7aed8af840520d0274111a94194ec1de838a44389da45602, '2018-10-24 22:00:18', 5412, 179, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(157, 0xd09533c1c20f510b7ccdcc66a32959c1ea2cc2d189e0c11f49c6a6aac894b4e8, '2018-10-24 22:00:21', 4972, 119, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(158, 0xfb4fd0df0e74af677eb77186ab87b37c212590bffb6767c50500c9ef7cc564ff, '2018-10-24 22:00:14', 10515, 6625, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(159, 0x97a899d145595caa07935b1fc78ccd82fd954ecacbeaea9acbb0bbbe399bc371, '2018-10-24 22:00:23', 5378, 21, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(160, 0x06e7ebabddd31a0562eaa08c852fed31e11d29738812394d9c46aa6326a0d052, '2018-10-24 22:00:28', 4988, 45, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(161, 0x9dfe45c1d3c38ab5087b0b9ff33b373533e588af8d21b2ca2f774c3b4bcda1c4, '2018-10-24 22:00:11', 21413, 23081, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(162, 0x8c93918056a02e2ce5178688b607b06ed15ed7f18c0a5a23923e8581ff91f240, '2018-10-24 22:00:29', 6652, 35, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(163, 0x05fc8a425d9f90172f4f6c75182744fef82db8d3aa7a5bc2bade594cc558fa76, '2018-10-24 22:00:33', 4598, 955, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(164, 0xb5a2e74336ddc3e0df8edfdd4544596616c3f83c44bfcca2b0f987693259c673, '2018-10-24 22:00:34', 5534, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(165, 0x84ade7c0acd593e38c5d7567b11749966056d6e411b7e2bae62723e64395e07d, '2018-10-24 22:00:36', 5529, 44, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(166, 0x32d711b96d3467c9d5ce3ae40842239efe39f5a4bdc0399b2e82182e41d41b8e, '2018-10-24 22:00:41', 3605, 1, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(167, 0xf03260e12b31be778fe08f8c7cb46a4cd485ae2e061dc7ff9587b930d1188acc, '2018-10-24 22:00:41', 4806, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(168, 0x01cbbdcb814e0b90d078d34f2b001215adb3efa09aab2a8749ba3fb8ff495ed5, '2018-10-24 22:00:43', 7721, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(169, 0xe3ae68fb758057bc80cbeaa93e853bc01bd04a9a4e264653c2612307951492b2, '2018-10-24 22:00:44', 8364, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(170, 0xf5b919f5f9a259deaa1719daed54ee157be2c02d500c31af2b7c03646c3878a3, '2018-10-24 22:00:48', 8392, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(171, 0x960183e8b68f058ff3884281f0f4c76e28f1d48293dc0d7748fd830608e4c9e8, '2018-10-24 22:00:52', 4282, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(172, 0x4c429ae2f75dc086a308fd27a1a1f7bd5416fcb20d9542933f645a1e726c8de8, '2018-10-24 22:00:55', 36084, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(173, 0x6419da55ebe6a7f928d2f4023ef7cb9c61992ba42ad4804b856b91fc82c620c9, '2018-10-24 22:00:54', 37263, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(174, 0xc3dc648f3d9c30b06348e151154fa36c0aa6504ebe4c441a882b5421bb29b51e, '2018-10-24 22:00:57', 35496, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(175, 0xe0b21b2553cd0b0860c5edf85f1df513db8e3c3e4264056077a0fc4debd97aeb, '2018-10-24 22:00:57', 35483, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(176, 0xdc888b2ac954dec97281e9dde84845f8c1e9e9abad2586c49479dfeaa729e470, '2018-10-24 22:01:33', 3337, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(177, 0xd3e59e499fdd9a94fab5811f4204bed0cf65a04dee6701f8d0f9af342d0550a8, '2018-10-24 22:01:31', 7183, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(178, 0xfe4e1a908231f231de4d61f06c35d0bacd49403f155358f7f530731e99c72724, '2018-10-24 22:01:33', 5587, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(179, 0xe03cf76773ec0f2a23eab9dbb2f4df3057b2e6ddb879f149e918ffecedefe1f8, '2018-10-24 22:01:33', 7946, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(180, 0xc0aadf0ede474b36f42fae773709df8d9fc03ad2b5a48f0b041ff1109e0c1217, '2018-10-24 22:01:41', 23756, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(181, 0xf02baa448c6250471e01f0b58743a47933395441c19a7bf49da305f5e0de609c, '2018-10-24 22:01:41', 39359, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(182, 0xa3330988569eb75c74802922260fdd7927a6621f23c306f57ced571ab9b5933a, '2018-10-24 22:01:41', 39376, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(183, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-24 22:02:20', 879, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(184, 0x0f6eae2c1e419fbac8091d5e07e4da35bf46187de30c396ec8f6a2f8fdd7b46c, '2018-10-24 22:01:43', 37921, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(185, 0x7e3a7565ebd0a7729afe5276e610d69f07ee08175bf42e47e36a7b9ab3549e1e, '2018-10-24 22:02:21', 1276, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(186, 0x8ce36f723c8db3cd34b3a9e0529935b868a98e73bcea0d47c2dbda4870809e6f, '2018-10-24 22:02:21', 1076, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(187, 0x37cddfc1e55c7eb399bdd01ca8433147b56c4600a460368a445611d41102f9da, '2018-10-24 22:02:23', 969, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(188, 0xcf532bcbb0e2471ef3514dcf5f6fb8755e993ef3403a78ee5fe323adc73e895b, '2018-10-24 22:02:23', 893, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(189, 0x04ae2e5d9021cef2f612daf5b55f63c7dcd330483b7f613c577ebd71c8e7ed7f, '2018-10-24 22:00:00', 144545, 0, b'0', 'map-tiles', 'java.lang.OutOfMemoryError: GC overhead limit exceeded', 1, NULL, NULL, NULL),
(190, 0xf988ac33f02310f93bca18b3f3c67ad450b8f5dac6a3bbc9bb2ab516e001a0b8, '2018-10-24 22:02:24', 1619, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(191, 0xf87f47e6a5dbe30839d6be8794a627e5fe49828c86de9d9e63a4fe17d9ab27ac, '2018-10-24 22:02:24', 1971, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(192, 0x17030ef85ac7356b373de7f941aa292126db38bf1edb5602468d5bf2ceffbbad, '2018-10-24 22:02:24', 2198, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(193, 0x41b4a89013db4d786dbd27a795db6b706f87ca122db1878ccf21b7b6158de8e8, '2018-10-24 22:02:25', 1824, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(194, 0xe542a4af8a7d0e8a95dd7bd72096f01a2aea1d06875bba54a573a6a156a63edd, '2018-10-24 22:02:26', 1040, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(195, 0x40ec626beacf5671048e375b6598ed570fc3deb9dc55d79b54649fecb41a2087, '2018-10-24 22:02:26', 1615, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(196, 0xe2bc74d5c98417a7b912ac24b79b876c79b0736b47084dabb55fea770f1aa07e, '2018-10-24 22:02:27', 1488, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(197, 0xbd47a5014313e47a7fcffc3018b20a586079e78bfb68b34e86abbcd736388ac2, '2018-10-24 22:02:27', 1422, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(198, 0x8a318fe351618c0f1c192f29ab2056f82c767e1b2bd118a00c0e9045d9ed0252, '2018-10-24 22:02:28', 2162, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(199, 0xa9b4c2404d60d636187e8ef56ce04ea5fad958c54fc51474ef97844d2b5a7f37, '2018-10-24 22:02:27', 2494, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(200, 0xd2893e4332eab6dd3f2f97deab3df94dcf15ef672b3f152cbd3023b4e179d6ba, '2018-10-24 22:02:28', 2442, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(201, 0xf4deb69c9ce4ff30869c57219767c9b8ae2914a3ca9d7b8e383ccacf99baabb2, '2018-10-24 22:02:30', 1951, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(202, 0xa992ef9126c9e47bacd274baaeaf2561cf373f2951c39068ca8f2124f5418450, '2018-10-24 22:02:30', 2208, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(203, 0x9a66698b0e4b9d299f9222bbe5cea1dd0ece0c7f82707d2051f7f2ceb482ba8f, '2018-10-24 22:02:30', 2038, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(204, 0xa5975d511440e7e1aedbe2e851e1ea2658795da2f2a78460053447d78a048ee6, '2018-10-24 22:02:30', 1956, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(205, 0xfa3f6606a90800b079efd410f05c63b828716ca5c0a4302f2f5d96be7415a386, '2018-10-24 22:02:31', 1767, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(206, 0x87e3aa38fa84e5d6c6dcc37b0e97f158dae2b2761f427defc4a0577a5432cf93, '2018-10-24 22:02:32', 742, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(207, 0xc1dfc6ea1e9d8267a00925ce303541516f3e3739ee5b84ab274ba14bca80c7e3, '2018-10-24 22:02:32', 2533, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(208, 0x7f123d4809f9ccd89c0d75c2f417850887047f7d12abe421c18e7cfd416eaf02, '2018-10-24 22:02:33', 2195, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(209, 0xb8b6e5cc648f9997d0ff4afb5b69001e29b969b862333142824663d29f0e53a5, '2018-10-24 22:02:32', 2363, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(210, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:02:33', 1924, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(211, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:02:35', 1954, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(212, 0x1b63e99edd8606a37b26a2ac10c9d6bb930c6637c834efad9717b5b7988b92c2, '2018-10-24 22:02:35', 3773, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(213, 0xbbb5ee00f7e8a9611d83b2417a6cc9af5fbe3ddfdd98cc2283ece305fcf22b2c, '2018-10-24 22:02:35', 3756, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(214, 0xaabb649207e619902dc3a6813fac49530d32ddd0ffee7478a3fff2c74eb807b7, '2018-10-24 22:02:35', 3755, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(215, 0x8302c3c25025f34e9316345ac8657c35d869b452ad9c4611458daa14218cc5ab, '2018-10-24 22:02:35', 3751, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(216, 0x26bfdba67cd7bac0965da902b57325a8ce412e29df7c409656988389dc449dc0, '2018-10-24 22:02:37', 3292, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(217, 0xc2f97c8a2e1a018a43d286e632d220c92486399e89f15cc25c9dc57f645073dc, '2018-10-24 22:02:39', 2933, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(218, 0xbdfd2decdcb391c6335a126137e015e52abb5888eaf0775ece4d47e3d70fd213, '2018-10-24 22:02:39', 2950, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(219, 0x44f2d210942c453eea491dc58e15d5dae85e9eed40fe4e0f90cfe0f109ee3865, '2018-10-24 22:02:39', 2926, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(220, 0xd113dd0617f6bb41279347135e0fa9a4f2a457c28d9cab6fc5d3f893a5f353bd, '2018-10-24 22:02:39', 4104, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(221, 0x42e75152cdd5b427d450097c36a740dd90b6f230bab6d3f160a6931e935acf1a, '2018-10-24 22:02:42', 4678, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(222, 0x24e1bc243fdc5fa55e6ae9ab1daa5d3bcfc7b8c3087855c0f51327096e1cc388, '2018-10-24 22:00:12', 243533, 0, b'0', 'map-tiles', 'java.lang.OutOfMemoryError: GC overhead limit exceeded', 1, NULL, NULL, NULL),
(223, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:04:19', 403, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(224, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:04:19', 426, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(225, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:05:11', 314, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(226, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:05:11', 339, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(227, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:05:33', 190, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(228, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:05:33', 205, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(229, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:05:46', 407, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(230, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:05:46', 410, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(231, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:05:59', 350, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(232, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:05:59', 276, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(233, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:06:10', 290, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(234, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:06:10', 386, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(235, 0xd18b3ed5959b9727147623499ac7f36b29c0571eecab5bee3143193ebb9abfa7, '2018-10-24 22:06:19', 669, 15, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(236, 0xd18b3ed5959b9727147623499ac7f36b29c0571eecab5bee3143193ebb9abfa7, '2018-10-24 22:06:19', 685, 15, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(237, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:06:23', 145, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(238, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:06:23', 165, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(239, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:07:44', 195, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(240, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:07:44', 223, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(241, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:08:12', 141, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(242, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:08:12', 197, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(243, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:09:47', 179, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(244, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:09:47', 188, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(245, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:10:22', 324, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(246, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:10:22', 431, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(247, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:10:48', 317, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(248, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:10:48', 392, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(249, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:00', 241, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(250, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:00', 223, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(251, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:23', 297, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(252, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:23', 519, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(253, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:27', 282, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(254, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:27', 296, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(255, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:30', 264, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(256, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:30', 264, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(257, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:32', 173, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(258, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:32', 243, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(259, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:35', 201, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(260, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:11:35', 207, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(261, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:12:06', 263, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(262, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:12:06', 292, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(263, 0x72426436f09dcd97c928d33a9f9dc5e2f3a98f1d2c46f6053258737b412f9da8, '2018-10-24 22:13:03', 557, 135, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(264, 0x72426436f09dcd97c928d33a9f9dc5e2f3a98f1d2c46f6053258737b412f9da8, '2018-10-24 22:13:03', 552, 135, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(265, 0x94223cc1aa4942333eef6353b5b3674878163820f1e72ef8f7c9332d9b37e5d7, '2018-10-24 22:13:11', 549, 168, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(266, 0x94223cc1aa4942333eef6353b5b3674878163820f1e72ef8f7c9332d9b37e5d7, '2018-10-24 22:13:11', 755, 168, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(267, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:13:16', 168, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(268, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:13:16', 167, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(269, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:18:26', 222, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(270, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:18:26', 223, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(271, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:48:00', 1567, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(272, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:48:00', 1832, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(273, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:50:53', 582, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(274, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:50:53', 615, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(275, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:51:49', 585, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(276, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:51:49', 702, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(277, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:53:26', 1138, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(278, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:53:26', 1259, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(279, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:54:01', 394, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(280, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:54:02', 443, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(281, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:56:08', 451, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(282, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:56:08', 472, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(283, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:57:04', 529, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(284, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:57:04', 588, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(285, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:58:30', 281, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(286, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 22:58:30', 281, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(287, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:00:31', 380, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(288, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:00:31', 379, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(289, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:01:00', 184, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(290, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:01:00', 206, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(291, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:09:34', 500, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(292, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:09:34', 517, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(293, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:13:49', 582, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(294, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:13:48', 870, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(295, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:14:13', 706, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(296, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:14:13', 772, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(297, 0x0b2d1e378db365a7e5266a8aa46ea62713f120cea2402c609b30ec532bbb0f92, '2018-10-24 23:23:25', 1807, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(298, 0xf04dbd119bc4cbab3e9e6ba47fb5e6f6c1bb4046cb9bedd5d5d9d55d6e37b704, '2018-10-24 23:23:25', 1778, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(299, 0xbf31e8c0d676c1e7a6dc902b7a7d68440001ef3bdc90a3fcbabb84800a402860, '2018-10-24 23:23:25', 1893, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(300, 0x1df18e7310dc94d23cea25f37c70d7bb81d6cf0a45c301255b210b415ac6f501, '2018-10-24 23:23:25', 1845, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(301, 0xe939063ca54dd106777712b34bda4debcb84a3c513504c27eb045d9df80fbaa5, '2018-10-24 23:23:28', 1847, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(302, 0x35059d9f07bc0c0e7ef9645ce224769ce87528ce4f00bb54b9ffd2a6c70c3508, '2018-10-24 23:23:28', 2084, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(303, 0x0fb4815424ce7b1e9e832c2bdd6cc910374f26e83927b76237b21bb1c05a0b61, '2018-10-24 23:23:28', 2368, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(304, 0xaa56a24da5fee9f92cfeb7c0988ba87b559e233e18c3a5da30d477feba2a0583, '2018-10-24 23:23:28', 2392, 19, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(305, 0x1e469311475d5c23d8948a076799d894b3f4a7f1e14ba7b872cb4d0591125e51, '2018-10-24 23:23:28', 2714, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(306, 0x195cd44db245f51e7ed7b901743d501f3e6cfa469bc89d27d7ffa02407848e2b, '2018-10-24 23:23:28', 2850, 36, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(307, 0xec4083aa44cc89581d3593014cde035060e511822f1a13d63355b6da3e86efb9, '2018-10-24 23:23:29', 1655, 4052, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(308, 0xcff9e6032fe6ed85ea6c79c028c92906a5955ccb0bdbfa3a482acf3504867d68, '2018-10-24 23:23:30', 1345, 14, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(309, 0x6a1180680208c6e8d1e64c69803f6b6e5ef22caa30f9a5d0c1c4ee9efd5f629d, '2018-10-24 23:23:30', 1630, 7, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(310, 0x45b427d7a03a8e851004266d878d8f78832a5fb4046c439e9c266783becd6f91, '2018-10-24 23:23:30', 2214, 44, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(311, 0x30f04f820c328f21c4e3e9e74917321c2ca824ae03b1e740a038be8db707280c, '2018-10-24 23:23:31', 2107, 17, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(312, 0x0cbd8c5f32db9d48ee767eb7de1e74bad0f8b4754eb2604e4267ef5bbfbe2729, '2018-10-24 23:23:32', 1506, 96, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(313, 0x5f0c209a4a518173bb71fb37d54193439b10496931291087009f9656ff74a136, '2018-10-24 23:23:32', 1763, 4, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(314, 0x17d535aadc01cce47ad338064d59b43674703f12fa2efeebb8058df50761400b, '2018-10-24 23:23:31', 3403, 6618, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(315, 0x5db9ade08159afe6d8b6c81137cfaf0947d15813c3f3c28d1f3af12bc316689c, '2018-10-24 23:23:34', 886, 17, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(316, 0x9ac9827f6390ac9c33ada25a2ea174bb9bb5955ec8127b5efcb3d7fcfa9f75a4, '2018-10-24 23:23:34', 1243, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(317, 0x24ecf62d2a3897bacc7bf671a8616bb539de577b8f271972124c899219dbd4a5, '2018-10-24 23:23:33', 3067, 3932, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(318, 0x41a96331f7f712d14441e082fd6523d5a08c9daff8b1ce4d0bee04111977c582, '2018-10-24 23:23:35', 1615, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(319, 0x10fae8fa43718ec8900c3d84127101313e6b8d266acb2072c3af6593d5e3f0cd, '2018-10-24 23:23:35', 1945, 101, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(320, 0x2f3c2f1f47d3d4761de1da8b79e6c35473b42a7083351abf78f02c925468c178, '2018-10-24 23:23:37', 1347, 37, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(321, 0xd27db044a5d8cef1ba22d168644210248ec6d6dad5287534fcbe6ae87a74321d, '2018-10-24 23:23:37', 1466, 1, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(322, 0xf318318c35078e4245ecbd7fa7a1b9779fd545ea16aaf801de43816379c8b006, '2018-10-24 23:23:38', 3646, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(323, 0x79173217d17ef1e654b2e6faa4e83802aea5e023e8787151bd26bf7c26d0e3e3, '2018-10-24 23:23:38', 5334, 5, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(324, 0xe4edce3d94f08cd8020c9745563960ca8f1cf7047ed7e5fd570b313b8ad2711e, '2018-10-24 23:23:38', 6723, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(325, 0xcc7b354cb048010d1abd72444422a2cb3ca12766289ab01b14cd1206727c6ece, '2018-10-24 23:23:31', 14899, 44431, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(326, 0xe2ef901e77ec1b2ff78f4d4fc396a149434886f7ae1b4933aaba0419eda2ec01, '2018-10-24 23:23:42', 3123, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(327, 0xd7981def660b44069651bc520e8ef27c24b626031acc0585904dbc7a0b118b85, '2018-10-24 23:23:38', 11089, 7028, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL);
INSERT INTO `query_execution` (`id`, `hash`, `started_at`, `running_time`, `result_rows`, `native`, `context`, `error`, `executor_id`, `card_id`, `dashboard_id`, `pulse_id`) VALUES
(328, 0x10d040d23fa4ab15cdb30d49c79d424719445867441c9c7bd635bcaa67827665, '2018-10-24 23:23:45', 7289, 18, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(329, 0x0d6c672319c255726e906ad8739a0a789be216262ef7f18c0c357cc962c04406, '2018-10-24 23:23:48', 7937, 14, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(330, 0xb27552c3d7e7cc7903ba8a033175ef30888f8783628d5bc89bc2b9230ecf588e, '2018-10-24 23:23:35', 22857, 18914, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(331, 0x7f241c5c499481dc9d58133e35e920f1a6f9e7f49c28f0b5198310e9df28209b, '2018-10-24 23:23:58', 6470, 36, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(332, 0x8a4da8ce4e36baf9940fc750da0cb7f4a83e34cf43428db94cd6eb533aa85521, '2018-10-24 23:23:38', 26481, 11681, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(333, 0x1c646da191e6c1b1998bce5aa70a9487fb0c7c26e4509cc9c14d235c39bd7523, '2018-10-24 23:23:45', 22326, 6570, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(334, 0x081e28d4bd17f41ab1438fbe5309907d9ce7d1ca47e0fccf5198eeecfc43a3b1, '2018-10-24 23:23:56', 13194, 1962, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(335, 0x3ddde5372b0493280c28e6d3e80d064b06b237a24ccf5b2d0b6b443e78b5e6d0, '2018-10-24 23:23:56', 15640, 10119, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(336, 0x010d95d03dc7f695e67ceb113de47ea958e57b1de692f917b23131de1d5efcac, '2018-10-24 23:24:13', 3661, 158, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(337, 0x08a560294913f0dc86e742c88d6f33ad254003fb98c0f40808eeb5a31cb5669e, '2018-10-24 23:24:14', 4233, 47, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(338, 0x83e135207be39bc66eb35cd30c7eba20cb72089a53d824079d785375d92c88d1, '2018-10-24 23:24:18', 3012, 3476, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(339, 0x68165175b7a9981e10092985442e6da701b936976cf1aac9c42853a74d182c38, '2018-10-24 23:24:20', 2941, 146, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(340, 0xa14682d5864065eb66c6d5545461629c43ca7e770ba46cfa219286045e5ba1de, '2018-10-24 23:24:17', 10009, 3918, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(341, 0xd734f0ed2a3a3e466c1d4d3c9df06b48e7de3d51ee3f5619f745bcddb3ea9154, '2018-10-24 23:24:27', 5243, 14, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(342, 0x02dc9fca9af73c13e0d89b38be85445dd3fa4c505700e1b9dfa9e09fd47f85ae, '2018-10-24 23:24:37', 87601, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(343, 0x2fb2864e7800cb384a327a7cb0bda71bac303b50de8f59285c2d88eb5fe6bb7c, '2018-10-24 23:24:32', 94307, 554, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(344, 0xfd674a0e65bb5241786b64e18d090ba71232d735ce6512cb4025105c6381e686, '2018-10-24 23:26:10', 7735, 4, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(345, 0xd1bd306eb7857e3712f9f8602e4f753046fd4cebc3beef84d8e625de6a63ddfa, '2018-10-24 23:26:10', 11681, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(346, 0x6e8dc551891bc8475aa36a33f3ce50dd09ccb019f4547a30ebe487a7359fc9f0, '2018-10-24 23:24:08', 199068, 0, b'0', 'map-tiles', 'GC overhead limit exceeded', 1, NULL, NULL, NULL),
(347, 0x8a256cc222aec42a59bae058da92526d5d205cdb0408216e08b0ada01d02edd0, '2018-10-24 23:27:27', 4079, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(348, 0x9f5f10e0fea41d90c1ff1993999a00c78bd49de7b0821dedf9a823e55ad5da97, '2018-10-24 23:27:27', 4259, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(349, 0x0eec7c34692c693b6c7e3dfd6253257ffaa1221b6df184deac9e0a932aa6ba5f, '2018-10-24 23:27:27', 6716, 12, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(350, 0xa3f499137761f2b30cfb32b10355c5b9a65c5f82a758a09c644b6c6a44091dcd, '2018-10-24 23:27:32', 6090, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(351, 0x8fd409dcfe4cf51f8082f7aef7fd130c339bb5dfe9622c71e8ea176f66fdd2d1, '2018-10-24 23:27:32', 6075, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(352, 0x2056928200c1f1aa88bebdb1e6e6506de35507ce0f69dd63751ecdec73c88957, '2018-10-24 23:24:24', 195707, 0, b'0', 'map-tiles', 'java.lang.OutOfMemoryError: GC overhead limit exceeded', 1, NULL, NULL, NULL),
(353, 0x60cbbd8c73ff296595189f7f0e70abeab1e5e61e00fe88319fb5274cb9ece538, '2018-10-24 23:27:34', 5943, 70, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(354, 0xd8edf3abc280f12d0c3b02f197dfc85be27dcb656d57e624da04c6afacd77813, '2018-10-24 23:27:38', 4092, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(355, 0xe57d4df5aacbf9630ca67ab0e4e6f16602e8b1b48f4f2c8e1fa83e484f776682, '2018-10-24 23:24:18', 203578, 32336, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(356, 0xd2228872d71c1a284c714154fe72dd940bcf31fdde1a523b021ed96fbd3494c0, '2018-10-24 23:27:38', 6035, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(357, 0xace9e93450fae941da68cc77473fbfde6f275fa87c1ddf26cb24cc3f4ed4260c, '2018-10-24 23:27:40', 5356, 815, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(358, 0x4f4ed8dfe05e38c4c50e0716601737131b5375b9cc49769cfdfbabf76dae4f51, '2018-10-24 23:27:40', 5272, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(359, 0xde8f8c87742c9a51bc968c22f55498770c7e02de8e393cbb2a7390bd03e8fa91, '2018-10-24 23:27:42', 4734, 7, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(360, 0x36d9a642a0dc78b1346edc339db4edb66b793a62bc5749fbf959ed9822374b0d, '2018-10-24 23:27:44', 4194, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(361, 0x41b1abc69baf5f4cca42add42066d57b87cc1f3e5fa84fb4097559f19bb65e4a, '2018-10-24 23:23:38', 250512, 0, b'0', 'map-tiles', 'java.lang.OutOfMemoryError: GC overhead limit exceeded', 1, NULL, NULL, NULL),
(362, 0x558fb4bfb95288ebd26164934b76e723ac444b9576bd4934e1427f2e0cee9a58, '2018-10-24 23:27:47', 3926, 1, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(363, 0xeba5f4dd75d85c7f29542c593b0bce01080ba85424ffe5336a97f30632b8d408, '2018-10-24 23:27:47', 4024, 0, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(364, 0x8633e0410688849455312f38bfc3062ac33a27e684a3ac0574bfdc122a26afe5, '2018-10-24 23:27:46', 5089, 60, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(365, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:28:02', 2497, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(366, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:28:02', 2755, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(367, 0x82515959772c5ae234cf60c0cf4cba0462ef25197754439bf64b001aeaaa1635, '2018-10-24 23:23:32', 282627, 149106, b'0', 'map-tiles', NULL, 1, NULL, NULL, NULL),
(368, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:48:58', 676, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(369, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-24 23:48:58', 822, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(370, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:20:18', 1943, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(371, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:20:18', 1930, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(372, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:21:09', 1106, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(373, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:21:09', 1156, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(374, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:22:04', 594, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(375, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:22:04', 818, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(376, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:29:31', 378, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(377, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:29:31', 360, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(378, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:31:44', 165, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(379, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:31:44', 251, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(380, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:32:26', 323, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(381, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:32:26', 439, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(382, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:32:41', 183, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(383, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:32:41', 312, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(384, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:32:56', 187, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(385, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:32:56', 231, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(386, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:33:18', 177, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(387, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:33:18', 219, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(388, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:34:44', 615, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(389, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:34:44', 785, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(390, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:35:28', 391, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(391, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:35:28', 389, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(392, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:35:40', 159, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(393, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:35:40', 259, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(394, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:35:44', 240, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(395, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:35:44', 248, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(396, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:36:59', 283, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(397, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:36:59', 328, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(398, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:37:03', 188, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(399, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:37:03', 197, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(400, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:37:23', 312, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(401, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:37:23', 321, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(402, 0x558fb4bfb95288ebd26164934b76e723ac444b9576bd4934e1427f2e0cee9a58, '2018-10-25 18:39:47', 334, 1, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(403, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-25 18:40:39', 391, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(404, 0x6c5432220b267732c8c42a5e65c05a21703c1e645c3caafd8ef68ee33ee8b4bc, '2018-10-25 18:40:45', 338, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(405, 0x19a517119109fc3d97061c7d68851dbe3299cbd4e16ca118ab4f4405f02736cd, '2018-10-25 18:41:10', 2088, 190, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(406, 0x8809590c61b1366b1d65b5c62e7dd018303ad5c738659fc3648cbbc115674cce, '2018-10-25 18:42:10', 553, 2, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(407, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:42:15', 677, 2122, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(408, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:42:55', 589, 2122, b'0', 'question', NULL, 1, 4, NULL, NULL),
(409, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:44:00', 659, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(410, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:45:11', 293, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(411, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:45:11', 301, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(412, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:45:19', 627, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(413, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:45:38', 185, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(414, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:45:38', 224, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(415, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:45:41', 589, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(416, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:49:16', 290, 225, b'0', 'embedded-dashboard', NULL, 1, 1, 1, NULL),
(417, 0xb5a8dd6ec4fae2d4d6ef8d0715434e4503b2b411de45fddaf8c7b11017dd9e53, '2018-10-25 18:49:16', 263, 225, b'0', 'embedded-dashboard', NULL, 1, 3, 1, NULL),
(418, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:49:20', 614, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(419, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:51:33', 1009, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(420, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:52:10', 737, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(421, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:52:32', 560, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(422, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:52:52', 627, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(423, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:53:12', 585, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(424, 0xb347019750573efcebbf6b2d1c0ad4de8d78278ce5ebe2c43d0b1642a70ba541, '2018-10-25 18:53:42', 1210, 2122, b'0', 'embedded-dashboard', NULL, 1, 4, 2, NULL),
(425, 0xa62f9420d9af6061559884078ee8d6793a70d334bf3f26cbb859f1fdf21d4ce4, '2018-10-29 23:58:33', 486, 2000, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(426, 0x54ada38246263fe5a43acb92c076efe12211a88f0ce54da937efff98709efc9c, '2018-10-29 23:58:56', 1016, 148, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(427, 0x6c250e9be60a96e73ddcea6526550bb074f9393bc0ab3bd5460d6d0c283a51a8, '2018-10-30 00:00:43', 1636, 4, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(428, 0xd6d0b5f2280a5a61c1fe471800f04ff41fcdfb5a076e3bb75f05549016da051e, '2018-10-30 00:01:20', 1159, 8, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(429, 0xd6d0b5f2280a5a61c1fe471800f04ff41fcdfb5a076e3bb75f05549016da051e, '2018-10-30 00:01:29', 1235, 8, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(430, 0xd6d0b5f2280a5a61c1fe471800f04ff41fcdfb5a076e3bb75f05549016da051e, '2018-10-30 00:09:18', 2012, 8, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(431, 0xd6d0b5f2280a5a61c1fe471800f04ff41fcdfb5a076e3bb75f05549016da051e, '2018-10-30 00:09:34', 2151, 8, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(432, 0xd6d0b5f2280a5a61c1fe471800f04ff41fcdfb5a076e3bb75f05549016da051e, '2018-10-30 00:10:19', 1646, 8, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(433, 0xd6d0b5f2280a5a61c1fe471800f04ff41fcdfb5a076e3bb75f05549016da051e, '2018-10-30 00:10:22', 1525, 8, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL),
(434, 0xd6d0b5f2280a5a61c1fe471800f04ff41fcdfb5a076e3bb75f05549016da051e, '2018-10-30 00:26:07', 4636, 8, b'0', 'ad-hoc', NULL, 1, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `report_card`
--

CREATE TABLE `report_card` (
  `id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `name` varchar(254) NOT NULL,
  `description` text,
  `display` varchar(254) NOT NULL,
  `dataset_query` text NOT NULL,
  `visualization_settings` text NOT NULL,
  `creator_id` int(11) NOT NULL,
  `database_id` int(11) DEFAULT NULL,
  `table_id` int(11) DEFAULT NULL,
  `query_type` varchar(16) DEFAULT NULL,
  `archived` bit(1) NOT NULL DEFAULT b'0',
  `collection_id` int(11) DEFAULT NULL COMMENT 'Optional ID of Collection this Card belongs to.',
  `public_uuid` char(36) DEFAULT NULL COMMENT 'Unique UUID used to in publically-accessible links to this Card.',
  `made_public_by_id` int(11) DEFAULT NULL COMMENT 'The ID of the User who first publically shared this Card.',
  `enable_embedding` bit(1) NOT NULL DEFAULT b'0' COMMENT 'Is this Card allowed to be embedded in different websites (using a signed JWT)?',
  `embedding_params` text COMMENT 'Serialized JSON containing information about required parameters that must be supplied when embedding this Card.',
  `cache_ttl` int(11) DEFAULT NULL COMMENT 'The maximum time, in seconds, to return cached results for this Card rather than running a new query.',
  `result_metadata` text COMMENT 'Serialized JSON containing metadata about the result columns from running the query.',
  `read_permissions` text COMMENT 'Permissions required to view this Card and run its query.',
  `collection_position` smallint(6) DEFAULT NULL COMMENT 'Optional pinned position for this item in its Collection. NULL means item is not pinned.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `report_card`
--

INSERT INTO `report_card` (`id`, `created_at`, `updated_at`, `name`, `description`, `display`, `dataset_query`, `visualization_settings`, `creator_id`, `database_id`, `table_id`, `query_type`, `archived`, `collection_id`, `public_uuid`, `made_public_by_id`, `enable_embedding`, `embedding_params`, `cache_ttl`, `result_metadata`, `read_permissions`, `collection_position`) VALUES
(1, '2018-10-24 04:56:44', '2018-10-25 18:49:17', 'Llamadas, Contar, Agrupado porDelito', NULL, 'bar', '{\"database\":2,\"type\":\"query\",\"query\":{\"source_table\":5,\"breakout\":[[\"field-id\",52]],\"aggregation\":[[\"count\"]]}}', '{\"graph.dimensions\":[\"Delito\"],\"graph.metrics\":[\"count\"]}', 1, 2, 5, 'query', b'0', NULL, NULL, NULL, b'0', NULL, NULL, '[{\"name\":\"Delito\",\"display_name\":\"Delito\",\"base_type\":\"type/Text\",\"fingerprint\":{\"global\":{\"distinct-count\":171},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":26.4584}}},\"special_type\":null},{\"name\":\"count\",\"display_name\":\"count\",\"base_type\":\"type/Integer\",\"special_type\":\"type/Quantity\",\"fingerprint\":{\"global\":{\"distinct-count\":160},\"type\":{\"type/Number\":{\"min\":1.0,\"max\":30448.0,\"avg\":1025.151111111111}}}}]', NULL, NULL),
(2, '2018-10-24 04:57:59', '2018-10-24 05:00:39', 'Llamadas, Contar', NULL, 'pie', '{\"query\":{\"source_table\":5,\"aggregation\":[[\"count\"]]},\"type\":\"query\",\"database\":2}', '{\"graph.dimensions\":[\"Delito\"],\"graph.metrics\":[\"count\"]}', 1, 2, 5, 'query', b'0', NULL, NULL, NULL, b'0', NULL, NULL, '[{\"name\":\"count\",\"display_name\":\"count\",\"base_type\":\"type/Integer\",\"special_type\":\"type/Quantity\",\"fingerprint\":{\"global\":{\"distinct-count\":1},\"type\":{\"type/Number\":{\"min\":230659.0,\"max\":230659.0,\"avg\":230659.0}}}}]', NULL, NULL),
(3, '2018-10-24 05:01:54', '2018-10-25 18:49:17', 'pie numero delitos', NULL, 'pie', '{\"database\":2,\"type\":\"query\",\"query\":{\"source_table\":5,\"breakout\":[[\"field-id\",52]],\"aggregation\":[[\"count\"]]}}', '{}', 1, 2, 5, 'query', b'0', NULL, NULL, NULL, b'0', NULL, NULL, '[{\"name\":\"Delito\",\"display_name\":\"Delito\",\"base_type\":\"type/Text\",\"fingerprint\":{\"global\":{\"distinct-count\":171},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":26.4584}}},\"special_type\":null},{\"name\":\"count\",\"display_name\":\"count\",\"base_type\":\"type/Integer\",\"special_type\":\"type/Quantity\",\"fingerprint\":{\"global\":{\"distinct-count\":160},\"type\":{\"type/Number\":{\"min\":1.0,\"max\":30448.0,\"avg\":1025.151111111111}}}}]', NULL, NULL),
(4, '2018-10-25 18:42:45', '2018-10-25 18:53:43', 'Mapa calor, cantidad delitos', NULL, 'map', '{\"query\":{\"source_table\":5,\"aggregation\":[[\"count\"]],\"breakout\":[[\"binning-strategy\",[\"field-id\",54],\"bin-width\",0.01],[\"binning-strategy\",[\"field-id\",44],\"bin-width\",0.01]]},\"type\":\"query\",\"database\":2}', '{\"map.type\":\"grid\"}', 1, 2, 5, 'query', b'0', NULL, NULL, NULL, b'0', NULL, NULL, '[{\"name\":\"latitud\",\"display_name\":\"Latitud\",\"base_type\":\"type/Decimal\",\"special_type\":\"type/Latitude\",\"fingerprint\":{\"global\":{\"distinct-count\":7899},\"type\":{\"type/Number\":{\"min\":23.834842,\"max\":27.004678,\"avg\":25.714043898300034}}}},{\"name\":\"longitud\",\"display_name\":\"Longitud\",\"base_type\":\"type/Decimal\",\"special_type\":\"type/Longitude\",\"fingerprint\":{\"global\":{\"distinct-count\":7952},\"type\":{\"type/Number\":{\"min\":-100.861013,\"max\":-99.284276,\"avg\":-100.29503817539998}}}},{\"name\":\"count\",\"display_name\":\"count\",\"base_type\":\"type/Integer\",\"special_type\":\"type/Quantity\",\"fingerprint\":{\"global\":{\"distinct-count\":463},\"type\":{\"type/Number\":{\"min\":1.0,\"max\":2381.0,\"avg\":108.69886899151744}}}}]', NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `report_cardfavorite`
--

CREATE TABLE `report_cardfavorite` (
  `id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `card_id` int(11) NOT NULL,
  `owner_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `report_dashboard`
--

CREATE TABLE `report_dashboard` (
  `id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `name` varchar(254) NOT NULL,
  `description` text,
  `creator_id` int(11) NOT NULL,
  `parameters` text NOT NULL,
  `points_of_interest` text,
  `caveats` text,
  `show_in_getting_started` bit(1) NOT NULL DEFAULT b'0',
  `public_uuid` char(36) DEFAULT NULL COMMENT 'Unique UUID used to in publically-accessible links to this Dashboard.',
  `made_public_by_id` int(11) DEFAULT NULL COMMENT 'The ID of the User who first publically shared this Dashboard.',
  `enable_embedding` bit(1) NOT NULL DEFAULT b'0' COMMENT 'Is this Dashboard allowed to be embedded in different websites (using a signed JWT)?',
  `embedding_params` text COMMENT 'Serialized JSON containing information about required parameters that must be supplied when embedding this Dashboard.',
  `archived` bit(1) NOT NULL DEFAULT b'0' COMMENT 'Is this Dashboard archived (effectively treated as deleted?)',
  `position` int(11) DEFAULT NULL COMMENT 'The position this Dashboard should appear in the Dashboards list, lower-numbered positions appearing before higher numbered ones.',
  `collection_id` int(11) DEFAULT NULL COMMENT 'Optional ID of Collection this Dashboard belongs to.',
  `collection_position` smallint(6) DEFAULT NULL COMMENT 'Optional pinned position for this item in its Collection. NULL means item is not pinned.'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `report_dashboard`
--

INSERT INTO `report_dashboard` (`id`, `created_at`, `updated_at`, `name`, `description`, `creator_id`, `parameters`, `points_of_interest`, `caveats`, `show_in_getting_started`, `public_uuid`, `made_public_by_id`, `enable_embedding`, `embedding_params`, `archived`, `position`, `collection_id`, `collection_position`) VALUES
(1, '2018-10-24 05:00:24', '2018-10-24 22:05:55', 'Tablero', NULL, 1, '[{\"name\":\"Dependencia\",\"slug\":\"dependencia\",\"id\":\"940739af\",\"type\":\"category\"},{\"name\":\"Fecha\",\"slug\":\"fecha\",\"id\":\"5e450ae7\",\"type\":\"category\"}]', NULL, NULL, b'0', NULL, NULL, b'1', '{\"dependencia\":\"enabled\",\"fecha\":\"enabled\"}', b'0', NULL, NULL, NULL),
(2, '2018-10-25 18:42:54', '2018-10-25 18:44:37', 'Mapas', NULL, 1, '[{\"name\":\"Dependencia\",\"slug\":\"dependencia\",\"id\":\"563f740f\",\"type\":\"category\"},{\"name\":\"Fecha\",\"slug\":\"fecha\",\"id\":\"fb3d8631\",\"type\":\"category\"}]', NULL, NULL, b'0', NULL, NULL, b'1', '{\"dependencia\":\"enabled\",\"fecha\":\"enabled\"}', b'0', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `report_dashboardcard`
--

CREATE TABLE `report_dashboardcard` (
  `id` int(11) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `sizeX` int(11) NOT NULL,
  `sizeY` int(11) NOT NULL,
  `row` int(11) NOT NULL DEFAULT '0',
  `col` int(11) NOT NULL DEFAULT '0',
  `card_id` int(11) DEFAULT NULL,
  `dashboard_id` int(11) NOT NULL,
  `parameter_mappings` text NOT NULL,
  `visualization_settings` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `report_dashboardcard`
--

INSERT INTO `report_dashboardcard` (`id`, `created_at`, `updated_at`, `sizeX`, `sizeY`, `row`, `col`, `card_id`, `dashboard_id`, `parameter_mappings`, `visualization_settings`) VALUES
(1, '2018-10-24 05:01:11', '2018-10-24 22:04:48', 18, 7, 0, 0, 1, 1, '[{\"parameter_id\":\"940739af\",\"card_id\":1,\"target\":[\"dimension\",[\"field-id\",40]]},{\"parameter_id\":\"5e450ae7\",\"card_id\":1,\"target\":[\"dimension\",[\"field-id\",46]]}]', '{}'),
(2, '2018-10-24 05:02:17', '2018-10-24 22:04:48', 10, 6, 7, 0, 3, 1, '[{\"parameter_id\":\"940739af\",\"card_id\":3,\"target\":[\"dimension\",[\"field-id\",40]]},{\"parameter_id\":\"5e450ae7\",\"card_id\":3,\"target\":[\"dimension\",[\"field-id\",46]]}]', '{}'),
(3, '2018-10-25 18:43:10', '2018-10-25 18:43:54', 18, 10, 0, 0, 4, 2, '[{\"parameter_id\":\"563f740f\",\"card_id\":4,\"target\":[\"dimension\",[\"field-id\",40]]},{\"parameter_id\":\"fb3d8631\",\"card_id\":4,\"target\":[\"dimension\",[\"field-id\",46]]}]', '{}');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `revision`
--

CREATE TABLE `revision` (
  `id` int(11) NOT NULL,
  `model` varchar(16) NOT NULL,
  `model_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `timestamp` datetime NOT NULL,
  `object` text NOT NULL,
  `is_reversion` bit(1) NOT NULL DEFAULT b'0',
  `is_creation` bit(1) NOT NULL DEFAULT b'0',
  `message` text
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `revision`
--

INSERT INTO `revision` (`id`, `model`, `model_id`, `user_id`, `timestamp`, `object`, `is_reversion`, `is_creation`, `message`) VALUES
(1, 'Card', 1, 1, '2018-10-24 04:56:44', '{\"description\":null,\"archived\":false,\"collection_position\":null,\"table_id\":5,\"result_metadata\":[{\"name\":\"Delito\",\"display_name\":\"Delito\",\"base_type\":\"type/Text\",\"fingerprint\":{\"global\":{\"distinct-count\":171},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":26.4584}}},\"special_type\":null},{\"name\":\"count\",\"display_name\":\"count\",\"base_type\":\"type/Integer\",\"special_type\":\"type/Quantity\",\"fingerprint\":{\"global\":{\"distinct-count\":160},\"type\":{\"type/Number\":{\"min\":1.0,\"max\":30448.0,\"avg\":1025.151111111111}}}}],\"database_id\":2,\"enable_embedding\":false,\"collection_id\":null,\"query_type\":\"query\",\"name\":\"Llamadas, Contar, Agrupado porDelito\",\"read_permissions\":null,\"creator_id\":1,\"made_public_by_id\":null,\"embedding_params\":null,\"cache_ttl\":null,\"dataset_query\":{\"database\":2,\"type\":\"query\",\"query\":{\"source_table\":5,\"breakout\":[[\"field-id\",52]],\"aggregation\":[[\"count\"]]}},\"id\":1,\"display\":\"bar\",\"visualization_settings\":{\"graph.dimensions\":[\"Delito\"],\"graph.metrics\":[\"count\"]},\"public_uuid\":null}', b'0', b'1', NULL),
(2, 'Card', 2, 1, '2018-10-24 04:57:59', '{\"description\":null,\"archived\":false,\"collection_position\":null,\"table_id\":5,\"result_metadata\":[{\"name\":\"count\",\"display_name\":\"count\",\"base_type\":\"type/Integer\",\"special_type\":\"type/Quantity\",\"fingerprint\":{\"global\":{\"distinct-count\":1},\"type\":{\"type/Number\":{\"min\":230659.0,\"max\":230659.0,\"avg\":230659.0}}}}],\"database_id\":2,\"enable_embedding\":false,\"collection_id\":null,\"query_type\":\"query\",\"name\":\"Llamadas, Contar\",\"read_permissions\":null,\"creator_id\":1,\"made_public_by_id\":null,\"embedding_params\":null,\"cache_ttl\":null,\"dataset_query\":{\"query\":{\"source_table\":5,\"aggregation\":[[\"count\"]]},\"type\":\"query\",\"database\":2},\"id\":2,\"display\":\"pie\",\"visualization_settings\":{\"graph.dimensions\":[\"Delito\"],\"graph.metrics\":[\"count\"]},\"public_uuid\":null}', b'0', b'1', NULL),
(3, 'Dashboard', 1, 1, '2018-10-24 05:00:24', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[]}', b'0', b'1', NULL),
(4, 'Dashboard', 1, 1, '2018-10-24 05:01:11', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":2,\"sizeY\":2,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]}]}', b'0', b'0', NULL),
(5, 'Dashboard', 1, 1, '2018-10-24 05:01:11', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]}]}', b'0', b'0', NULL),
(6, 'Dashboard', 1, 1, '2018-10-24 05:01:11', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]}]}', b'0', b'0', NULL),
(7, 'Card', 3, 1, '2018-10-24 05:01:54', '{\"description\":null,\"archived\":false,\"collection_position\":null,\"table_id\":5,\"result_metadata\":[{\"name\":\"Delito\",\"display_name\":\"Delito\",\"base_type\":\"type/Text\",\"fingerprint\":{\"global\":{\"distinct-count\":171},\"type\":{\"type/Text\":{\"percent-json\":0.0,\"percent-url\":0.0,\"percent-email\":0.0,\"average-length\":26.4584}}},\"special_type\":null},{\"name\":\"count\",\"display_name\":\"count\",\"base_type\":\"type/Integer\",\"special_type\":\"type/Quantity\",\"fingerprint\":{\"global\":{\"distinct-count\":160},\"type\":{\"type/Number\":{\"min\":1.0,\"max\":30448.0,\"avg\":1025.151111111111}}}}],\"database_id\":2,\"enable_embedding\":false,\"collection_id\":null,\"query_type\":\"query\",\"name\":\"pie numero delitos\",\"read_permissions\":null,\"creator_id\":1,\"made_public_by_id\":null,\"embedding_params\":null,\"cache_ttl\":null,\"dataset_query\":{\"database\":2,\"type\":\"query\",\"query\":{\"source_table\":5,\"breakout\":[[\"field-id\",52]],\"aggregation\":[[\"count\"]]}},\"id\":3,\"display\":\"pie\",\"visualization_settings\":{},\"public_uuid\":null}', b'0', b'1', NULL),
(8, 'Dashboard', 1, 1, '2018-10-24 05:02:17', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":2,\"sizeY\":2,\"row\":0,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(9, 'Dashboard', 1, 1, '2018-10-24 05:02:17', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(10, 'Dashboard', 1, 1, '2018-10-24 05:02:17', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(11, 'Dashboard', 1, 1, '2018-10-24 21:39:22', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(12, 'Dashboard', 1, 1, '2018-10-24 21:39:22', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(13, 'Dashboard', 1, 1, '2018-10-24 22:02:39', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(14, 'Dashboard', 1, 1, '2018-10-24 22:04:47', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(15, 'Dashboard', 1, 1, '2018-10-24 22:04:48', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(16, 'Dashboard', 1, 1, '2018-10-24 22:04:48', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(17, 'Dashboard', 1, 1, '2018-10-24 22:05:55', '{\"description\":null,\"name\":\"Tablero\",\"cards\":[{\"sizeX\":18,\"sizeY\":7,\"row\":0,\"col\":0,\"id\":1,\"card_id\":1,\"series\":[]},{\"sizeX\":10,\"sizeY\":6,\"row\":7,\"col\":0,\"id\":2,\"card_id\":3,\"series\":[]}]}', b'0', b'0', NULL),
(18, 'Card', 4, 1, '2018-10-25 18:42:45', '{\"description\":null,\"archived\":false,\"collection_position\":null,\"table_id\":5,\"result_metadata\":[{\"name\":\"latitud\",\"display_name\":\"Latitud\",\"base_type\":\"type/Decimal\",\"special_type\":\"type/Latitude\",\"fingerprint\":{\"global\":{\"distinct-count\":7899},\"type\":{\"type/Number\":{\"min\":23.834842,\"max\":27.004678,\"avg\":25.714043898300034}}}},{\"name\":\"longitud\",\"display_name\":\"Longitud\",\"base_type\":\"type/Decimal\",\"special_type\":\"type/Longitude\",\"fingerprint\":{\"global\":{\"distinct-count\":7952},\"type\":{\"type/Number\":{\"min\":-100.861013,\"max\":-99.284276,\"avg\":-100.29503817539998}}}},{\"name\":\"count\",\"display_name\":\"count\",\"base_type\":\"type/Integer\",\"special_type\":\"type/Quantity\",\"fingerprint\":{\"global\":{\"distinct-count\":463},\"type\":{\"type/Number\":{\"min\":1.0,\"max\":2381.0,\"avg\":108.69886899151744}}}}],\"database_id\":2,\"enable_embedding\":false,\"collection_id\":null,\"query_type\":\"query\",\"name\":\"Mapa calor, cantidad delitos\",\"read_permissions\":null,\"creator_id\":1,\"made_public_by_id\":null,\"embedding_params\":null,\"cache_ttl\":null,\"dataset_query\":{\"query\":{\"source_table\":5,\"aggregation\":[[\"count\"]],\"breakout\":[[\"binning-strategy\",[\"field-id\",54],\"bin-width\",0.01],[\"binning-strategy\",[\"field-id\",44],\"bin-width\",0.01]]},\"type\":\"query\",\"database\":2},\"id\":4,\"display\":\"map\",\"visualization_settings\":{\"map.type\":\"grid\"},\"public_uuid\":null}', b'0', b'1', NULL),
(19, 'Dashboard', 2, 1, '2018-10-25 18:42:54', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[]}', b'0', b'1', NULL),
(20, 'Dashboard', 2, 1, '2018-10-25 18:43:10', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[{\"sizeX\":2,\"sizeY\":2,\"row\":0,\"col\":0,\"id\":3,\"card_id\":4,\"series\":[]}]}', b'0', b'0', NULL),
(21, 'Dashboard', 2, 1, '2018-10-25 18:43:10', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[{\"sizeX\":18,\"sizeY\":10,\"row\":0,\"col\":0,\"id\":3,\"card_id\":4,\"series\":[]}]}', b'0', b'0', NULL),
(22, 'Dashboard', 2, 1, '2018-10-25 18:43:11', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[{\"sizeX\":18,\"sizeY\":10,\"row\":0,\"col\":0,\"id\":3,\"card_id\":4,\"series\":[]}]}', b'0', b'0', NULL),
(23, 'Dashboard', 2, 1, '2018-10-25 18:43:54', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[{\"sizeX\":18,\"sizeY\":10,\"row\":0,\"col\":0,\"id\":3,\"card_id\":4,\"series\":[]}]}', b'0', b'0', NULL),
(24, 'Dashboard', 2, 1, '2018-10-25 18:43:54', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[{\"sizeX\":18,\"sizeY\":10,\"row\":0,\"col\":0,\"id\":3,\"card_id\":4,\"series\":[]}]}', b'0', b'0', NULL),
(25, 'Dashboard', 2, 1, '2018-10-25 18:43:55', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[{\"sizeX\":18,\"sizeY\":10,\"row\":0,\"col\":0,\"id\":3,\"card_id\":4,\"series\":[]}]}', b'0', b'0', NULL),
(26, 'Dashboard', 2, 1, '2018-10-25 18:44:37', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[{\"sizeX\":18,\"sizeY\":10,\"row\":0,\"col\":0,\"id\":3,\"card_id\":4,\"series\":[]}]}', b'0', b'0', NULL),
(27, 'Dashboard', 2, 1, '2018-10-25 18:44:37', '{\"description\":null,\"name\":\"Mapas\",\"cards\":[{\"sizeX\":18,\"sizeY\":10,\"row\":0,\"col\":0,\"id\":3,\"card_id\":4,\"series\":[]}]}', b'0', b'0', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `segment`
--

CREATE TABLE `segment` (
  `id` int(11) NOT NULL,
  `table_id` int(11) NOT NULL,
  `creator_id` int(11) NOT NULL,
  `name` varchar(254) NOT NULL,
  `description` text,
  `archived` bit(1) DEFAULT b'0',
  `definition` text NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `points_of_interest` text,
  `caveats` text,
  `show_in_getting_started` bit(1) NOT NULL DEFAULT b'0'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `setting`
--

CREATE TABLE `setting` (
  `key` varchar(254) NOT NULL,
  `value` text
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `setting`
--

INSERT INTO `setting` (`key`, `value`) VALUES
('admin-email', 'admin@admin.com'),
('anon-tracking-enabled', 'true'),
('embedding-secret-key', '06e0c06b76d332a2e58977a73b5ebf336a18c29a0711e635df58b58b15d73004'),
('enable-embedding', 'true'),
('settings-last-updated', '2018-10-29 22:26:51'),
('site-name', 'bmt'),
('site-url', 'http://localhost:3005'),
('site-uuid', 'ea2d0f00-db67-4e5f-b470-c89c85c102ed'),
('version-info', '{\"latest\":{\"version\":\"v0.30.4\",\"released\":\"2018-09-27T12:09:36.358Z\",\"patch\":true,\"highlights\":[\"Metabase fails to launch in Chinese\",\"Fix token status checking\",\"Fix BigQuery SQL parameters with encrypted DB details\"]},\"older\":[{\"version\":\"v0.30.3\",\"released\":\"2018-09-13T12:09:36.358Z\",\"patch\":true,\"highlights\":[\"Localization for Chinese, Japanese, Turkish, Persian\",\"Self referencing FK leads to exception\",\"Security improvements\"]},{\"version\":\"v0.30.2\",\"released\":\"2018-09-06T12:09:36.358Z\",\"patch\":true,\"highlights\":[\"Localization for French + Norwegian\",\"Stability fixes for HTTP/2\"]},{\"version\":\"v0.30.1\",\"released\":\"2018-08-08T12:09:36.358Z\",\"patch\":true,\"highlights\":[\"Localization for Portuguese\",\"Timezone fix\",\"SQL Template tag re-ordering fix\"]},{\"version\":\"v0.30.0\",\"released\":\"2018-08-08T12:09:36.358Z\",\"patch\":false,\"highlights\":[\"App wide search\",\"Enhanced Collection permissions\",\"Comparison X-Rays\"]},{\"version\":\"v0.29.3\",\"released\":\"2018-05-12T12:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix X-ray rules loading on Oracle JVM 8\"]},{\"version\":\"v0.29.2\",\"released\":\"2018-05-10T12:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix Spark Driver\"]},{\"version\":\"v0.29.1\",\"released\":\"2018-05-10T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Better heroku memory consumption\",\"Fixed X-Ray Bugs\",\"Drill through from line chart selects wrong date\"]},{\"version\":\"v0.29.0\",\"released\":\"2018-05-01T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"New and Improved X-Rays\",\"Search field values\",\"Spark SQL Support\"]},{\"version\":\"v0.28.6\",\"released\":\"2018-04-12T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix chart rendering in pulses\"]},{\"version\":\"v0.28.5\",\"released\":\"2018-04-04T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix memory consumption for SQL templates\",\"Fix public dashboards parameter validation\",\"Fix Unable to add cards to dashboards or search for cards, StackOverflowError on backend\"]},{\"version\":\"v0.28.4\",\"released\":\"2018-03-29T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix broken embedded dashboards\",\"Fix migration regression\",\"Fix input typing bug\"]},{\"version\":\"v0.28.3\",\"released\":\"2018-03-23T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Security improvements\"]},{\"version\":\"v0.28.2\",\"released\":\"2018-03-20T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Security improvements\",\"Sort on custom and saved metrics\",\"Performance improvements for large numbers of questions and dashboards\"]},{\"version\":\"v0.28.1\",\"released\":\"2018-02-09T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix admin panel update string\",\"Fix pulse rendering bug\",\"Fix CSV & XLS download bug\"]},{\"version\":\"v0.28.0\",\"released\":\"2018-02-07T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"Text Cards in Dashboards\",\"Pulse + Alert attachments\",\"Performance Improvements\"]},{\"version\":\"v0.27.2\",\"released\":\"2017-12-12T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Migration bug fix\"]},{\"version\":\"v0.27.1\",\"released\":\"2017-12-01T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Migration bug fix\",\"Apply filters to embedded downloads\"]},{\"version\":\"v0.27.0\",\"released\":\"2017-11-27T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"Alerts\",\"X-Ray insights\",\"Charting improvements\"]},{\"version\":\"v0.26.2\",\"released\":\"2017-09-27T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Update Redshift Driver\",\"Support Java 9\",\"Fix performance issue with fields listing\"]},{\"version\":\"v0.26.1\",\"released\":\"2017-09-27T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix migration issue on MySQL\"]},{\"version\":\"v0.26.0\",\"released\":\"2017-09-26T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Segment + Metric X-Rays and Comparisons\",\"Better control over metadata introspection process\",\"Improved Timezone support and bug fixes\"]},{\"version\":\"v0.25.2\",\"released\":\"2017-08-09T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Bug and performance fixes\"]},{\"version\":\"v0.25.1\",\"released\":\"2017-07-27T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"After upgrading to 0.25, unknown protocol error.\",\"Don\'t show saved questions in the permissions database lists\",\"Elastic beanstalk upgrades broken in 0.25 \"]},{\"version\":\"v0.25.0\",\"released\":\"2017-07-25T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"Nested questions\",\"Enum and custom remapping support\",\"LDAP authentication support\"]},{\"version\":\"v0.24.2\",\"released\":\"2017-06-01T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Misc Bug fixes\"]},{\"version\":\"v0.24.1\",\"released\":\"2017-05-10T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix upgrades with MySQL/Mariadb\"]},{\"version\":\"v0.24.0\",\"released\":\"2017-05-10T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"Drill-through + Actions\",\"Result Caching\",\"Presto Driver\"]},{\"version\":\"v0.23.1\",\"released\":\"2017-03-30T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Filter widgets for SQL Template Variables\",\"Fix spurious startup error\",\"Java 7 startup bug fixed\"]},{\"version\":\"v0.23.0\",\"released\":\"2017-03-21T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"Public links for cards + dashboards\",\"Embedding cards + dashboards in other applications\",\"Encryption of database credentials\"]},{\"version\":\"v0.22.2\",\"released\":\"2017-01-10T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix startup on OpenJDK 7\"]},{\"version\":\"v0.22.1\",\"released\":\"2017-01-10T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"IMPORTANT: Closed a Collections Permissions security hole\",\"Improved startup performance\",\"Bug fixes\"]},{\"version\":\"v0.22.0\",\"released\":\"2017-01-10T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"Collections + Collections Permissions\",\"Multiple Aggregations\",\"Custom Expressions\"]},{\"version\":\"v0.21.1\",\"released\":\"2016-12-08T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"BigQuery bug fixes\",\"Charting bug fixes\"]},{\"version\":\"v0.21.0\",\"released\":\"2016-12-08T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"Google Analytics Driver\",\"Vertica Driver\",\"Better Time + Date Filters\"]},{\"version\":\"v0.20.3\",\"released\":\"2016-10-26T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix H2->MySQL/PostgreSQL migrations, part 2\"]},{\"version\":\"v0.20.2\",\"released\":\"2016-10-25T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Support Oracle 10+11\",\"Fix H2->MySQL/PostgreSQL migrations\",\"Revision timestamp fix\"]},{\"version\":\"v0.20.1\",\"released\":\"2016-10-18T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"Lots of bug fixes\"]},{\"version\":\"v0.20.0\",\"released\":\"2016-10-11T11:09:36.358Z\",\"patch\":false,\"highlights\":[\"Data access permissions\",\"Oracle Driver\",\"Charting improvements\"]},{\"version\":\"v0.19.3\",\"released\":\"2016-08-12T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"fix Dashboard editing header\"]},{\"version\":\"v0.19.2\",\"released\":\"2016-08-10T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"fix Dashboard chart titles\",\"fix pin map saving\"]},{\"version\":\"v0.19.1\",\"released\":\"2016-08-04T11:09:36.358Z\",\"patch\":true,\"highlights\":[\"fix Dashboard Filter Editing\",\"fix CSV Download of SQL Templates\",\"fix Metabot enabled toggle\"]},{\"version\":\"v0.19.0\",\"released\":\"2016-08-01T21:09:36.358Z\",\"patch\":false,\"highlights\":[\"SSO via Google Accounts\",\"SQL Templates\",\"Better charting controls\"]},{\"version\":\"v0.18.1\",\"released\":\"2016-06-29T21:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix for Hour of day sorting bug\",\"Fix for Column ordering bug in BigQuery\",\"Fix for Mongo charting bug\"]},{\"version\":\"v0.18.0\",\"released\":\"2016-06-022T21:09:36.358Z\",\"patch\":false,\"highlights\":[\"Dashboard Filters\",\"Crate.IO Support\",\"Checklist for Metabase Admins\",\"Converting Metabase Questions -> SQL\"]},{\"version\":\"v0.17.1\",\"released\":\"2016-05-04T21:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fix for Line chart ordering bug\",\"Fix for Time granularity bugs\"]},{\"version\":\"v0.17.0\",\"released\":\"2016-05-04T21:09:36.358Z\",\"patch\":false,\"highlights\":[\"Tags + Search for Saved Questions\",\"Calculated columns\",\"Faster Syncing of Metadata\",\"Lots of database driver improvements and bug fixes\"]},{\"version\":\"v0.16.1\",\"released\":\"2016-05-04T21:09:36.358Z\",\"patch\":true,\"highlights\":[\"Fixes for several time alignment issues (timezones)\",\"Resolved problem with SQL Server db connections\"]},{\"version\":\"v0.16.0\",\"released\":\"2016-05-04T21:09:36.358Z\",\"patch\":false,\"highlights\":[\"Fullscreen (and fabulous) Dashboards\",\"Say hello to Metabot in Slack\"]}]}');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `view_log`
--

CREATE TABLE `view_log` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `model` varchar(16) NOT NULL,
  `model_id` int(11) NOT NULL,
  `timestamp` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `view_log`
--

INSERT INTO `view_log` (`id`, `user_id`, `model`, `model_id`, `timestamp`) VALUES
(1, 1, 'card', 1, '2018-10-24 04:56:44'),
(2, 1, 'card', 2, '2018-10-24 04:57:59'),
(3, 1, 'card', 2, '2018-10-24 04:59:55'),
(4, 1, 'card', 1, '2018-10-24 05:00:03'),
(5, 1, 'dashboard', 1, '2018-10-24 05:00:24'),
(6, 1, 'dashboard', 1, '2018-10-24 05:01:11'),
(7, 1, 'card', 3, '2018-10-24 05:01:54'),
(8, 1, 'dashboard', 1, '2018-10-24 05:01:56'),
(9, 1, 'dashboard', 1, '2018-10-24 05:02:17'),
(10, 1, 'dashboard', 1, '2018-10-24 21:33:52'),
(11, 1, 'dashboard', 1, '2018-10-24 21:35:08'),
(12, 1, 'dashboard', 1, '2018-10-24 21:35:30'),
(13, 1, 'dashboard', 1, '2018-10-24 21:57:03'),
(14, 1, 'dashboard', 1, '2018-10-24 22:04:48'),
(15, 1, 'card', 4, '2018-10-25 18:42:45'),
(16, 1, 'dashboard', 2, '2018-10-25 18:42:55'),
(17, 1, 'dashboard', 2, '2018-10-25 18:43:11'),
(18, 1, 'dashboard', 2, '2018-10-25 18:43:55');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `activity`
--
ALTER TABLE `activity`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_activity_timestamp` (`timestamp`),
  ADD KEY `idx_activity_user_id` (`user_id`),
  ADD KEY `idx_activity_custom_id` (`custom_id`);

--
-- Indices de la tabla `card_label`
--
ALTER TABLE `card_label`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_card_label_card_id_label_id` (`card_id`,`label_id`),
  ADD KEY `idx_card_label_card_id` (`card_id`),
  ADD KEY `idx_card_label_label_id` (`label_id`);

--
-- Indices de la tabla `collection`
--
ALTER TABLE `collection`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_collection_personal_owner_id` (`personal_owner_id`),
  ADD KEY `idx_collection_location` (`location`),
  ADD KEY `idx_collection_personal_owner_id` (`personal_owner_id`);

--
-- Indices de la tabla `collection_revision`
--
ALTER TABLE `collection_revision`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_collection_revision_user_id` (`user_id`);

--
-- Indices de la tabla `computation_job`
--
ALTER TABLE `computation_job`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_computation_job_ref_user_id` (`creator_id`);

--
-- Indices de la tabla `computation_job_result`
--
ALTER TABLE `computation_job_result`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_computation_result_ref_job_id` (`job_id`);

--
-- Indices de la tabla `core_session`
--
ALTER TABLE `core_session`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_session_ref_user_id` (`user_id`);

--
-- Indices de la tabla `core_user`
--
ALTER TABLE `core_user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indices de la tabla `dashboardcard_series`
--
ALTER TABLE `dashboardcard_series`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_dashboardcard_series_dashboardcard_id` (`dashboardcard_id`),
  ADD KEY `idx_dashboardcard_series_card_id` (`card_id`);

--
-- Indices de la tabla `dashboard_favorite`
--
ALTER TABLE `dashboard_favorite`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_dashboard_favorite_user_id_dashboard_id` (`user_id`,`dashboard_id`),
  ADD KEY `idx_dashboard_favorite_user_id` (`user_id`),
  ADD KEY `idx_dashboard_favorite_dashboard_id` (`dashboard_id`);

--
-- Indices de la tabla `DATABASECHANGELOGLOCK`
--
ALTER TABLE `DATABASECHANGELOGLOCK`
  ADD PRIMARY KEY (`ID`);

--
-- Indices de la tabla `data_migrations`
--
ALTER TABLE `data_migrations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_data_migrations_id` (`id`);

--
-- Indices de la tabla `dependency`
--
ALTER TABLE `dependency`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_dependency_model` (`model`),
  ADD KEY `idx_dependency_model_id` (`model_id`),
  ADD KEY `idx_dependency_dependent_on_model` (`dependent_on_model`),
  ADD KEY `idx_dependency_dependent_on_id` (`dependent_on_id`);

--
-- Indices de la tabla `dimension`
--
ALTER TABLE `dimension`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_dimension_field_id_name` (`field_id`,`name`),
  ADD KEY `fk_dimension_displayfk_ref_field_id` (`human_readable_field_id`),
  ADD KEY `idx_dimension_field_id` (`field_id`);

--
-- Indices de la tabla `label`
--
ALTER TABLE `label`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `idx_label_slug` (`slug`);

--
-- Indices de la tabla `metabase_database`
--
ALTER TABLE `metabase_database`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `metabase_field`
--
ALTER TABLE `metabase_field`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_field_table_id` (`table_id`),
  ADD KEY `fk_field_parent_ref_field_id` (`parent_id`);

--
-- Indices de la tabla `metabase_fieldvalues`
--
ALTER TABLE `metabase_fieldvalues`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_fieldvalues_field_id` (`field_id`);

--
-- Indices de la tabla `metabase_table`
--
ALTER TABLE `metabase_table`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_table_db_id` (`db_id`),
  ADD KEY `idx_metabase_table_show_in_getting_started` (`show_in_getting_started`),
  ADD KEY `idx_metabase_table_db_id_schema` (`schema`);

--
-- Indices de la tabla `metric`
--
ALTER TABLE `metric`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_metric_creator_id` (`creator_id`),
  ADD KEY `idx_metric_table_id` (`table_id`),
  ADD KEY `idx_metric_show_in_getting_started` (`show_in_getting_started`);

--
-- Indices de la tabla `metric_important_field`
--
ALTER TABLE `metric_important_field`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_metric_important_field_metric_id_field_id` (`metric_id`,`field_id`),
  ADD KEY `idx_metric_important_field_metric_id` (`metric_id`),
  ADD KEY `idx_metric_important_field_field_id` (`field_id`);

--
-- Indices de la tabla `permissions`
--
ALTER TABLE `permissions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `group_id` (`group_id`,`object`),
  ADD KEY `idx_permissions_group_id` (`group_id`),
  ADD KEY `idx_permissions_object` (`object`),
  ADD KEY `idx_permissions_group_id_object` (`object`);

--
-- Indices de la tabla `permissions_group`
--
ALTER TABLE `permissions_group`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_permissions_group_name` (`name`),
  ADD KEY `idx_permissions_group_name` (`name`);

--
-- Indices de la tabla `permissions_group_membership`
--
ALTER TABLE `permissions_group_membership`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_permissions_group_membership_user_id_group_id` (`user_id`,`group_id`),
  ADD KEY `idx_permissions_group_membership_group_id` (`group_id`),
  ADD KEY `idx_permissions_group_membership_user_id` (`user_id`),
  ADD KEY `idx_permissions_group_membership_group_id_user_id` (`user_id`);

--
-- Indices de la tabla `permissions_revision`
--
ALTER TABLE `permissions_revision`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_permissions_revision_user_id` (`user_id`);

--
-- Indices de la tabla `pulse`
--
ALTER TABLE `pulse`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_pulse_creator_id` (`creator_id`),
  ADD KEY `idx_pulse_collection_id` (`collection_id`);

--
-- Indices de la tabla `pulse_card`
--
ALTER TABLE `pulse_card`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_pulse_card_pulse_id` (`pulse_id`),
  ADD KEY `idx_pulse_card_card_id` (`card_id`);

--
-- Indices de la tabla `pulse_channel`
--
ALTER TABLE `pulse_channel`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_pulse_channel_pulse_id` (`pulse_id`),
  ADD KEY `idx_pulse_channel_schedule_type` (`schedule_type`);

--
-- Indices de la tabla `pulse_channel_recipient`
--
ALTER TABLE `pulse_channel_recipient`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_pulse_channel_recipient_ref_user_id` (`user_id`),
  ADD KEY `fk_pulse_channel_recipient_ref_pulse_channel_id` (`pulse_channel_id`);

--
-- Indices de la tabla `QRTZ_BLOB_TRIGGERS`
--
ALTER TABLE `QRTZ_BLOB_TRIGGERS`
  ADD PRIMARY KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`);

--
-- Indices de la tabla `QRTZ_CALENDARS`
--
ALTER TABLE `QRTZ_CALENDARS`
  ADD PRIMARY KEY (`SCHED_NAME`,`CALENDAR_NAME`);

--
-- Indices de la tabla `QRTZ_CRON_TRIGGERS`
--
ALTER TABLE `QRTZ_CRON_TRIGGERS`
  ADD PRIMARY KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`);

--
-- Indices de la tabla `QRTZ_FIRED_TRIGGERS`
--
ALTER TABLE `QRTZ_FIRED_TRIGGERS`
  ADD PRIMARY KEY (`SCHED_NAME`,`ENTRY_ID`),
  ADD KEY `IDX_QRTZ_FT_TRIG_INST_NAME` (`SCHED_NAME`,`INSTANCE_NAME`),
  ADD KEY `IDX_QRTZ_FT_INST_JOB_REQ_RCVRY` (`SCHED_NAME`,`INSTANCE_NAME`,`REQUESTS_RECOVERY`),
  ADD KEY `IDX_QRTZ_FT_J_G` (`SCHED_NAME`,`JOB_NAME`,`JOB_GROUP`),
  ADD KEY `IDX_QRTZ_FT_JG` (`SCHED_NAME`,`JOB_GROUP`),
  ADD KEY `IDX_QRTZ_FT_T_G` (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`),
  ADD KEY `IDX_QRTZ_FT_TG` (`SCHED_NAME`,`TRIGGER_GROUP`);

--
-- Indices de la tabla `QRTZ_JOB_DETAILS`
--
ALTER TABLE `QRTZ_JOB_DETAILS`
  ADD PRIMARY KEY (`SCHED_NAME`,`JOB_NAME`,`JOB_GROUP`),
  ADD KEY `IDX_QRTZ_J_REQ_RECOVERY` (`SCHED_NAME`,`REQUESTS_RECOVERY`),
  ADD KEY `IDX_QRTZ_J_GRP` (`SCHED_NAME`,`JOB_GROUP`);

--
-- Indices de la tabla `QRTZ_LOCKS`
--
ALTER TABLE `QRTZ_LOCKS`
  ADD PRIMARY KEY (`SCHED_NAME`,`LOCK_NAME`);

--
-- Indices de la tabla `QRTZ_PAUSED_TRIGGER_GRPS`
--
ALTER TABLE `QRTZ_PAUSED_TRIGGER_GRPS`
  ADD PRIMARY KEY (`SCHED_NAME`,`TRIGGER_GROUP`);

--
-- Indices de la tabla `QRTZ_SCHEDULER_STATE`
--
ALTER TABLE `QRTZ_SCHEDULER_STATE`
  ADD PRIMARY KEY (`SCHED_NAME`,`INSTANCE_NAME`);

--
-- Indices de la tabla `QRTZ_SIMPLE_TRIGGERS`
--
ALTER TABLE `QRTZ_SIMPLE_TRIGGERS`
  ADD PRIMARY KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`);

--
-- Indices de la tabla `QRTZ_SIMPROP_TRIGGERS`
--
ALTER TABLE `QRTZ_SIMPROP_TRIGGERS`
  ADD PRIMARY KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`);

--
-- Indices de la tabla `QRTZ_TRIGGERS`
--
ALTER TABLE `QRTZ_TRIGGERS`
  ADD PRIMARY KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`),
  ADD KEY `IDX_QRTZ_T_J` (`SCHED_NAME`,`JOB_NAME`,`JOB_GROUP`),
  ADD KEY `IDX_QRTZ_T_JG` (`SCHED_NAME`,`JOB_GROUP`),
  ADD KEY `IDX_QRTZ_T_C` (`SCHED_NAME`,`CALENDAR_NAME`),
  ADD KEY `IDX_QRTZ_T_G` (`SCHED_NAME`,`TRIGGER_GROUP`),
  ADD KEY `IDX_QRTZ_T_STATE` (`SCHED_NAME`,`TRIGGER_STATE`),
  ADD KEY `IDX_QRTZ_T_N_STATE` (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`,`TRIGGER_STATE`),
  ADD KEY `IDX_QRTZ_T_N_G_STATE` (`SCHED_NAME`,`TRIGGER_GROUP`,`TRIGGER_STATE`),
  ADD KEY `IDX_QRTZ_T_NEXT_FIRE_TIME` (`SCHED_NAME`,`NEXT_FIRE_TIME`),
  ADD KEY `IDX_QRTZ_T_NFT_ST` (`SCHED_NAME`,`TRIGGER_STATE`,`NEXT_FIRE_TIME`),
  ADD KEY `IDX_QRTZ_T_NFT_MISFIRE` (`SCHED_NAME`,`MISFIRE_INSTR`,`NEXT_FIRE_TIME`),
  ADD KEY `IDX_QRTZ_T_NFT_ST_MISFIRE` (`SCHED_NAME`,`MISFIRE_INSTR`,`NEXT_FIRE_TIME`,`TRIGGER_STATE`),
  ADD KEY `IDX_QRTZ_T_NFT_ST_MISFIRE_GRP` (`SCHED_NAME`,`MISFIRE_INSTR`,`NEXT_FIRE_TIME`,`TRIGGER_GROUP`,`TRIGGER_STATE`);

--
-- Indices de la tabla `query`
--
ALTER TABLE `query`
  ADD PRIMARY KEY (`query_hash`);

--
-- Indices de la tabla `query_cache`
--
ALTER TABLE `query_cache`
  ADD PRIMARY KEY (`query_hash`),
  ADD KEY `idx_query_cache_updated_at` (`updated_at`);

--
-- Indices de la tabla `query_execution`
--
ALTER TABLE `query_execution`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_query_execution_started_at` (`started_at`),
  ADD KEY `idx_query_execution_query_hash_started_at` (`started_at`);

--
-- Indices de la tabla `report_card`
--
ALTER TABLE `report_card`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `public_uuid` (`public_uuid`),
  ADD KEY `idx_card_creator_id` (`creator_id`),
  ADD KEY `fk_report_card_ref_database_id` (`database_id`),
  ADD KEY `fk_report_card_ref_table_id` (`table_id`),
  ADD KEY `idx_card_collection_id` (`collection_id`),
  ADD KEY `fk_card_made_public_by_id` (`made_public_by_id`),
  ADD KEY `idx_card_public_uuid` (`public_uuid`);

--
-- Indices de la tabla `report_cardfavorite`
--
ALTER TABLE `report_cardfavorite`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `idx_unique_cardfavorite_card_id_owner_id` (`card_id`,`owner_id`),
  ADD KEY `idx_cardfavorite_card_id` (`card_id`),
  ADD KEY `idx_cardfavorite_owner_id` (`owner_id`);

--
-- Indices de la tabla `report_dashboard`
--
ALTER TABLE `report_dashboard`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `public_uuid` (`public_uuid`),
  ADD KEY `idx_dashboard_creator_id` (`creator_id`),
  ADD KEY `idx_report_dashboard_show_in_getting_started` (`show_in_getting_started`),
  ADD KEY `fk_dashboard_made_public_by_id` (`made_public_by_id`),
  ADD KEY `idx_dashboard_public_uuid` (`public_uuid`),
  ADD KEY `idx_dashboard_collection_id` (`collection_id`);

--
-- Indices de la tabla `report_dashboardcard`
--
ALTER TABLE `report_dashboardcard`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_dashboardcard_card_id` (`card_id`),
  ADD KEY `idx_dashboardcard_dashboard_id` (`dashboard_id`);

--
-- Indices de la tabla `revision`
--
ALTER TABLE `revision`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_revision_ref_user_id` (`user_id`),
  ADD KEY `idx_revision_model_model_id` (`model_id`);

--
-- Indices de la tabla `segment`
--
ALTER TABLE `segment`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_segment_creator_id` (`creator_id`),
  ADD KEY `idx_segment_table_id` (`table_id`),
  ADD KEY `idx_segment_show_in_getting_started` (`show_in_getting_started`);

--
-- Indices de la tabla `setting`
--
ALTER TABLE `setting`
  ADD PRIMARY KEY (`key`);

--
-- Indices de la tabla `view_log`
--
ALTER TABLE `view_log`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_view_log_user_id` (`user_id`),
  ADD KEY `idx_view_log_timestamp` (`model_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `activity`
--
ALTER TABLE `activity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `card_label`
--
ALTER TABLE `card_label`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `collection`
--
ALTER TABLE `collection`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `collection_revision`
--
ALTER TABLE `collection_revision`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `computation_job`
--
ALTER TABLE `computation_job`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `computation_job_result`
--
ALTER TABLE `computation_job_result`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `core_user`
--
ALTER TABLE `core_user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `dashboardcard_series`
--
ALTER TABLE `dashboardcard_series`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `dashboard_favorite`
--
ALTER TABLE `dashboard_favorite`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `dependency`
--
ALTER TABLE `dependency`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `dimension`
--
ALTER TABLE `dimension`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `label`
--
ALTER TABLE `label`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `metabase_database`
--
ALTER TABLE `metabase_database`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `metabase_field`
--
ALTER TABLE `metabase_field`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=137;

--
-- AUTO_INCREMENT de la tabla `metabase_fieldvalues`
--
ALTER TABLE `metabase_fieldvalues`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `metabase_table`
--
ALTER TABLE `metabase_table`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `metric`
--
ALTER TABLE `metric`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `metric_important_field`
--
ALTER TABLE `metric_important_field`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `permissions`
--
ALTER TABLE `permissions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT de la tabla `permissions_group`
--
ALTER TABLE `permissions_group`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `permissions_group_membership`
--
ALTER TABLE `permissions_group_membership`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `permissions_revision`
--
ALTER TABLE `permissions_revision`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pulse`
--
ALTER TABLE `pulse`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pulse_card`
--
ALTER TABLE `pulse_card`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pulse_channel`
--
ALTER TABLE `pulse_channel`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pulse_channel_recipient`
--
ALTER TABLE `pulse_channel_recipient`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `query_execution`
--
ALTER TABLE `query_execution`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=435;

--
-- AUTO_INCREMENT de la tabla `report_card`
--
ALTER TABLE `report_card`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `report_cardfavorite`
--
ALTER TABLE `report_cardfavorite`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `report_dashboard`
--
ALTER TABLE `report_dashboard`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `report_dashboardcard`
--
ALTER TABLE `report_dashboardcard`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `revision`
--
ALTER TABLE `revision`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT de la tabla `segment`
--
ALTER TABLE `segment`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `view_log`
--
ALTER TABLE `view_log`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `activity`
--
ALTER TABLE `activity`
  ADD CONSTRAINT `fk_activity_ref_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `card_label`
--
ALTER TABLE `card_label`
  ADD CONSTRAINT `fk_card_label_ref_card_id` FOREIGN KEY (`card_id`) REFERENCES `report_card` (`id`),
  ADD CONSTRAINT `fk_card_label_ref_label_id` FOREIGN KEY (`label_id`) REFERENCES `label` (`id`);

--
-- Filtros para la tabla `collection`
--
ALTER TABLE `collection`
  ADD CONSTRAINT `fk_collection_personal_owner_id` FOREIGN KEY (`personal_owner_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `collection_revision`
--
ALTER TABLE `collection_revision`
  ADD CONSTRAINT `fk_collection_revision_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `computation_job`
--
ALTER TABLE `computation_job`
  ADD CONSTRAINT `fk_computation_job_ref_user_id` FOREIGN KEY (`creator_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `computation_job_result`
--
ALTER TABLE `computation_job_result`
  ADD CONSTRAINT `fk_computation_result_ref_job_id` FOREIGN KEY (`job_id`) REFERENCES `computation_job` (`id`);

--
-- Filtros para la tabla `core_session`
--
ALTER TABLE `core_session`
  ADD CONSTRAINT `fk_session_ref_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `dashboardcard_series`
--
ALTER TABLE `dashboardcard_series`
  ADD CONSTRAINT `fk_dashboardcard_series_ref_card_id` FOREIGN KEY (`card_id`) REFERENCES `report_card` (`id`),
  ADD CONSTRAINT `fk_dashboardcard_series_ref_dashboardcard_id` FOREIGN KEY (`dashboardcard_id`) REFERENCES `report_dashboardcard` (`id`);

--
-- Filtros para la tabla `dashboard_favorite`
--
ALTER TABLE `dashboard_favorite`
  ADD CONSTRAINT `fk_dashboard_favorite_dashboard_id` FOREIGN KEY (`dashboard_id`) REFERENCES `report_dashboard` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_dashboard_favorite_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `dimension`
--
ALTER TABLE `dimension`
  ADD CONSTRAINT `fk_dimension_displayfk_ref_field_id` FOREIGN KEY (`human_readable_field_id`) REFERENCES `metabase_field` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_dimension_ref_field_id` FOREIGN KEY (`field_id`) REFERENCES `metabase_field` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `metabase_field`
--
ALTER TABLE `metabase_field`
  ADD CONSTRAINT `fk_field_parent_ref_field_id` FOREIGN KEY (`parent_id`) REFERENCES `metabase_field` (`id`),
  ADD CONSTRAINT `fk_field_ref_table_id` FOREIGN KEY (`table_id`) REFERENCES `metabase_table` (`id`);

--
-- Filtros para la tabla `metabase_fieldvalues`
--
ALTER TABLE `metabase_fieldvalues`
  ADD CONSTRAINT `fk_fieldvalues_ref_field_id` FOREIGN KEY (`field_id`) REFERENCES `metabase_field` (`id`);

--
-- Filtros para la tabla `metabase_table`
--
ALTER TABLE `metabase_table`
  ADD CONSTRAINT `fk_table_ref_database_id` FOREIGN KEY (`db_id`) REFERENCES `metabase_database` (`id`);

--
-- Filtros para la tabla `metric`
--
ALTER TABLE `metric`
  ADD CONSTRAINT `fk_metric_ref_creator_id` FOREIGN KEY (`creator_id`) REFERENCES `core_user` (`id`),
  ADD CONSTRAINT `fk_metric_ref_table_id` FOREIGN KEY (`table_id`) REFERENCES `metabase_table` (`id`);

--
-- Filtros para la tabla `metric_important_field`
--
ALTER TABLE `metric_important_field`
  ADD CONSTRAINT `fk_metric_important_field_metabase_field_id` FOREIGN KEY (`field_id`) REFERENCES `metabase_field` (`id`),
  ADD CONSTRAINT `fk_metric_important_field_metric_id` FOREIGN KEY (`metric_id`) REFERENCES `metric` (`id`);

--
-- Filtros para la tabla `permissions`
--
ALTER TABLE `permissions`
  ADD CONSTRAINT `fk_permissions_group_id` FOREIGN KEY (`group_id`) REFERENCES `permissions_group` (`id`);

--
-- Filtros para la tabla `permissions_group_membership`
--
ALTER TABLE `permissions_group_membership`
  ADD CONSTRAINT `fk_permissions_group_group_id` FOREIGN KEY (`group_id`) REFERENCES `permissions_group` (`id`),
  ADD CONSTRAINT `fk_permissions_group_membership_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `permissions_revision`
--
ALTER TABLE `permissions_revision`
  ADD CONSTRAINT `fk_permissions_revision_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `pulse`
--
ALTER TABLE `pulse`
  ADD CONSTRAINT `fk_pulse_collection_id` FOREIGN KEY (`collection_id`) REFERENCES `collection` (`id`),
  ADD CONSTRAINT `fk_pulse_ref_creator_id` FOREIGN KEY (`creator_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `pulse_card`
--
ALTER TABLE `pulse_card`
  ADD CONSTRAINT `fk_pulse_card_ref_card_id` FOREIGN KEY (`card_id`) REFERENCES `report_card` (`id`),
  ADD CONSTRAINT `fk_pulse_card_ref_pulse_id` FOREIGN KEY (`pulse_id`) REFERENCES `pulse` (`id`);

--
-- Filtros para la tabla `pulse_channel`
--
ALTER TABLE `pulse_channel`
  ADD CONSTRAINT `fk_pulse_channel_ref_pulse_id` FOREIGN KEY (`pulse_id`) REFERENCES `pulse` (`id`);

--
-- Filtros para la tabla `pulse_channel_recipient`
--
ALTER TABLE `pulse_channel_recipient`
  ADD CONSTRAINT `fk_pulse_channel_recipient_ref_pulse_channel_id` FOREIGN KEY (`pulse_channel_id`) REFERENCES `pulse_channel` (`id`),
  ADD CONSTRAINT `fk_pulse_channel_recipient_ref_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `QRTZ_BLOB_TRIGGERS`
--
ALTER TABLE `QRTZ_BLOB_TRIGGERS`
  ADD CONSTRAINT `FK_QRTZ_BLOB_TRIGGERS_TRIGGERS` FOREIGN KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`) REFERENCES `QRTZ_TRIGGERS` (`SCHED_NAME`, `TRIGGER_NAME`, `TRIGGER_GROUP`);

--
-- Filtros para la tabla `QRTZ_CRON_TRIGGERS`
--
ALTER TABLE `QRTZ_CRON_TRIGGERS`
  ADD CONSTRAINT `FK_QRTZ_CRON_TRIGGERS_TRIGGERS` FOREIGN KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`) REFERENCES `QRTZ_TRIGGERS` (`SCHED_NAME`, `TRIGGER_NAME`, `TRIGGER_GROUP`);

--
-- Filtros para la tabla `QRTZ_SIMPLE_TRIGGERS`
--
ALTER TABLE `QRTZ_SIMPLE_TRIGGERS`
  ADD CONSTRAINT `FK_QRTZ_SIMPLE_TRIGGERS_TRIGGERS` FOREIGN KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`) REFERENCES `QRTZ_TRIGGERS` (`SCHED_NAME`, `TRIGGER_NAME`, `TRIGGER_GROUP`);

--
-- Filtros para la tabla `QRTZ_SIMPROP_TRIGGERS`
--
ALTER TABLE `QRTZ_SIMPROP_TRIGGERS`
  ADD CONSTRAINT `FK_QRTZ_SIMPROP_TRIGGERS_TRIGGERS` FOREIGN KEY (`SCHED_NAME`,`TRIGGER_NAME`,`TRIGGER_GROUP`) REFERENCES `QRTZ_TRIGGERS` (`SCHED_NAME`, `TRIGGER_NAME`, `TRIGGER_GROUP`);

--
-- Filtros para la tabla `QRTZ_TRIGGERS`
--
ALTER TABLE `QRTZ_TRIGGERS`
  ADD CONSTRAINT `FK_QRTZ_TRIGGERS_JOB_DETAILS` FOREIGN KEY (`SCHED_NAME`,`JOB_NAME`,`JOB_GROUP`) REFERENCES `QRTZ_JOB_DETAILS` (`SCHED_NAME`, `JOB_NAME`, `JOB_GROUP`);

--
-- Filtros para la tabla `report_card`
--
ALTER TABLE `report_card`
  ADD CONSTRAINT `fk_card_collection_id` FOREIGN KEY (`collection_id`) REFERENCES `collection` (`id`),
  ADD CONSTRAINT `fk_card_made_public_by_id` FOREIGN KEY (`made_public_by_id`) REFERENCES `core_user` (`id`),
  ADD CONSTRAINT `fk_card_ref_user_id` FOREIGN KEY (`creator_id`) REFERENCES `core_user` (`id`),
  ADD CONSTRAINT `fk_report_card_ref_database_id` FOREIGN KEY (`database_id`) REFERENCES `metabase_database` (`id`),
  ADD CONSTRAINT `fk_report_card_ref_table_id` FOREIGN KEY (`table_id`) REFERENCES `metabase_table` (`id`);

--
-- Filtros para la tabla `report_cardfavorite`
--
ALTER TABLE `report_cardfavorite`
  ADD CONSTRAINT `fk_cardfavorite_ref_card_id` FOREIGN KEY (`card_id`) REFERENCES `report_card` (`id`),
  ADD CONSTRAINT `fk_cardfavorite_ref_user_id` FOREIGN KEY (`owner_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `report_dashboard`
--
ALTER TABLE `report_dashboard`
  ADD CONSTRAINT `fk_dashboard_collection_id` FOREIGN KEY (`collection_id`) REFERENCES `collection` (`id`),
  ADD CONSTRAINT `fk_dashboard_made_public_by_id` FOREIGN KEY (`made_public_by_id`) REFERENCES `core_user` (`id`),
  ADD CONSTRAINT `fk_dashboard_ref_user_id` FOREIGN KEY (`creator_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `report_dashboardcard`
--
ALTER TABLE `report_dashboardcard`
  ADD CONSTRAINT `fk_dashboardcard_ref_card_id` FOREIGN KEY (`card_id`) REFERENCES `report_card` (`id`),
  ADD CONSTRAINT `fk_dashboardcard_ref_dashboard_id` FOREIGN KEY (`dashboard_id`) REFERENCES `report_dashboard` (`id`);

--
-- Filtros para la tabla `revision`
--
ALTER TABLE `revision`
  ADD CONSTRAINT `fk_revision_ref_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`);

--
-- Filtros para la tabla `segment`
--
ALTER TABLE `segment`
  ADD CONSTRAINT `fk_segment_ref_creator_id` FOREIGN KEY (`creator_id`) REFERENCES `core_user` (`id`),
  ADD CONSTRAINT `fk_segment_ref_table_id` FOREIGN KEY (`table_id`) REFERENCES `metabase_table` (`id`);

--
-- Filtros para la tabla `view_log`
--
ALTER TABLE `view_log`
  ADD CONSTRAINT `fk_view_log_ref_user_id` FOREIGN KEY (`user_id`) REFERENCES `core_user` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
