import { useContext, useEffect } from "react";
import { TopBar } from "../components";
import {
  ManagementButton,
  ManagementButtonsContainer,
  ManagementContainer,
  ManagementHeader,
  TaskManagementContainer,
} from "../styles";
import { UserContext } from "../contexts/UserContext";
import { Typography } from "@mui/material";
import { Emoji } from "emoji-picker-react";
import { Task } from "../types/user";

const ArchivedTasks = () => {
  const { user } = useContext(UserContext);
  const { tasks } = user;

  useEffect(() => {
    document.title = "Todo App - Archived Tasks";
  }, []);

  const archivedTasks = tasks.filter((task) => task.archived);

  const renderTasks = (tasks: Task[], title: string) => {
    return (
      <>
        <Typography variant="h6" sx={{ fontWeight: 500, my: "8px" }}>
          {title}
        </Typography>
        {tasks.map((task) => (
          <TaskManagementContainer
            key={task.id}
            backgroundClr={task.color}
            translate="no"
          >
            <Typography
              variant="body1"
              component="span"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                wordBreak: "break-word",
                opacity: 0.7,
              }}
            >
              <Emoji size={24} unified={task.emoji || ""} emojiStyle={user.emojisStyle} />{" "}
              {task.name}
            </Typography>
          </TaskManagementContainer>
        ))}
      </>
    );
  };

  return (
    <>
      <TopBar title="Archived Tasks" />
      <ManagementHeader>Your Archived Tasks</ManagementHeader>
      <ManagementContainer>
        {archivedTasks.length > 0 ? (
          renderTasks(archivedTasks, `Archived Tasks (${archivedTasks.length})`)
        ) : (
          <h3 style={{ opacity: 0.8, fontStyle: "italic" }}>
            You don't have any archived tasks
          </h3>
        )}
      </ManagementContainer>
      <ManagementButtonsContainer>
        <Typography
          variant="body2"
          sx={{ opacity: 0.7, textAlign: "center", mt: 2 }}
        >
          Archived tasks are read-only and cannot be recovered.
        </Typography>
      </ManagementButtonsContainer>
    </>
  );
};

export default ArchivedTasks;
