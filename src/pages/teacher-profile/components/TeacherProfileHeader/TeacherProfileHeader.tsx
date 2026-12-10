
// import { Avatar, Rate, Tag, Typography } from "antd";
// import {
//   CheckCircleFilled,
//   EyeOutlined,
//   TeamOutlined,
// } from "@ant-design/icons";

// import type { TeacherProfileDetails } from "../../teacher-profile.types";
// import { dictionary } from "@/dictionaries";

// import "./TeacherProfileHeader.css";

// const { Text, Title } = Typography;

// interface TeacherProfileHeaderProps {
//   teacher: TeacherProfileDetails;
// }

// function TeacherProfileHeader({
//   teacher,
// }: TeacherProfileHeaderProps) {
//   const labels = dictionary.teacher.;

//   const fullName = `${teacher.firstName} ${teacher.lastName}`;

//   return (
//     <section className="teacher-profile-header" dir="rtl">
//       <div className="teacher-profile-header__cover">
//         {teacher.status === "approved" && (
//           <Tag className="teacher-profile-header__verified">
//             <CheckCircleFilled />
//             {labels.verified}
//           </Tag>
//         )}
//       </div>

//       <div className="teacher-profile-header__body">
//         <div className="teacher-profile-header__identity">
//           <Avatar
//             src={teacher.avatar}
//             size={96}
//             className="teacher-profile-header__avatar"
//           >
//             {teacher.firstName.charAt(0)}
//           </Avatar>

//           <div className="teacher-profile-header__name">
//             <Title level={4}>
//               {fullName}

//               {teacher.status === "approved" && (
//                 <CheckCircleFilled className="teacher-profile-header__check" />
//               )}
//             </Title>

//             <Text className="teacher-profile-header__skill">
//               {teacher.skillTitle}
//             </Text>
//           </div>
//         </div>

//         <div className="teacher-profile-header__summary">
//           <div className="teacher-profile-header__rating">
//             <Rate
//               disabled
//               allowHalf
//               value={teacher.rating}
//             />
//             <Text>{teacher.rating.toLocaleString("fa-IR")}</Text>
//           </div>

//           <Text className="teacher-profile-header__reviews">
//             {teacher.reviewsCount.toLocaleString("fa-IR")} {labels.reviews}
//           </Text>
//         </div>

//         <div className="teacher-profile-header__stats">
//           <div className="teacher-profile-header__stat">
//             <EyeOutlined />
//             <Text>
//               {teacher.stats.profileViews.toLocaleString("fa-IR")}
//             </Text>
//             <Text>{labels.profileViews}</Text>
//           </div>

//           <div className="teacher-profile-header__stat">
//             <TeamOutlined />
//             <Text>
//               {teacher.stats.searchAppearances.toLocaleString("fa-IR")}
//             </Text>
//             <Text>{labels.searchAppearances}</Text>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default TeacherProfileHeader;
