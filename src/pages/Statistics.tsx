import { useContext, useMemo } from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { CheckCircle, PendingActions, TrendingUp } from "@mui/icons-material";
import styled from "@emotion/styled";
import { UserContext } from "../contexts/UserContext";
import { TopBar } from "../components";

const Statistics = () => {
  const { user } = useContext(UserContext);
  const { tasks, settings } = user;

  const stats = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay() + 1); // Start from Monday
    startOfWeek.setHours(0, 0, 0, 0);

    const completedThisWeek = tasks.filter((task) => {
      if (!task.done) return false;
      const taskDate = new Date(task.date);
      return taskDate >= startOfWeek && taskDate <= now;
    }).length;

    const pendingTasks = tasks.filter((task) => !task.done).length;

    // Calculate daily completed tasks for the last 7 days
    const last7Days: { day: string; count: number }[] = [];
    const dayNames = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(now.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const nextDate = new Date(date);
      nextDate.setDate(date.getDate() + 1);

      const dayIndex = date.getDay();
      const dayName = dayNames[dayIndex];

      const completedOnDay = tasks.filter((task) => {
        if (!task.done) return false;
        const taskDate = new Date(task.date);
        return taskDate >= date && taskDate < nextDate;
      }).length;

      last7Days.push({
        day: dayName,
        count: completedOnDay,
      });
    }

    return {
      completedThisWeek,
      pendingTasks,
      last7Days,
    };
  }, [tasks]);

  return (
    <>
      <TopBar title="Statistics" />
      <Container glow={settings.enableGlow}>
        <StatsGrid>
          <StatCard glow={settings.enableGlow} iconColor="#4caf50">
            <CardContent>
              <IconBox>
                <CheckCircle sx={{ fontSize: 40 }} />
              </IconBox>
              <Typography variant="h6" color="text.secondary">
                Completed This Week
              </Typography>
              <Typography variant="h3" fontWeight="bold">
                {stats.completedThisWeek}
              </Typography>
            </CardContent>
          </StatCard>

          <StatCard glow={settings.enableGlow} iconColor="#ff9800">
            <CardContent>
              <IconBox>
                <PendingActions sx={{ fontSize: 40 }} />
              </IconBox>
              <Typography variant="h6" color="text.secondary">
                Pending Tasks
              </Typography>
              <Typography variant="h3" fontWeight="bold">
                {stats.pendingTasks}
              </Typography>
            </CardContent>
          </StatCard>
        </StatsGrid>

        <ChartCard glow={settings.enableGlow}>
          <CardContent>
            <ChartTitle>
              <TrendingUp sx={{ fontSize: 28, mr: 1 }} />
              <Typography variant="h6">Daily Progress (Last 7 Days)</Typography>
            </ChartTitle>
            <Box sx={{ width: "100%", height: 300 }}>
              <BarChart
                dataset={stats.last7Days}
                xAxis={[
                  {
                    scaleType: "band",
                    dataKey: "day",
                    tickLabelStyle: {
                      fontSize: 12,
                    },
                  },
                ]}
                yAxis={[
                  {
                    tickMinStep: 1,
                  },
                ]}
                series={[
                  {
                    dataKey: "count",
                    label: "Completed",
                    color: "#1976d2",
                  },
                ]}
                grid={{
                  horizontal: true,
                }}
                margin={{
                  top: 20,
                  right: 20,
                  bottom: 40,
                  left: 40,
                }}
              />
            </Box>
          </CardContent>
        </ChartCard>
      </Container>
    </>
  );
};

const Container = styled(Box)<{ glow: boolean }>`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 16px 100px;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (min-width: 1024px) {
    padding: 0 16vw 100px;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
`;

const StatCard = styled(Card)<{ glow: boolean; iconColor: string }>`
  border-radius: 16px;
  background: ${({ theme }) => theme.secondary};
  backdrop-filter: blur(10px);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ glow, iconColor }) =>
      glow ? `0 8px 30px ${iconColor}40` : "none"};
  }

  .MuiCardContent-root {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 24px !important;
  }
`;

const IconBox = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  background: ${({ theme }) => theme.primary}20;
  color: ${({ theme }) => theme.primary};
`;

const ChartCard = styled(Card)<{ glow: boolean }>`
  border-radius: 16px;
  background: ${({ theme }) => theme.secondary};
  backdrop-filter: blur(10px);

  .MuiCardContent-root {
    padding: 24px !important;
  }
`;

const ChartTitle = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  color: ${({ theme }) => (theme.darkmode ? "#ffffff" : "#000000")};
`;

export default Statistics;
