'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  LogOut,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { taskService } from '@/lib/task-service';
import { Task, CreateTaskData, UpdateTaskData } from '@/types';
import { TaskCard } from '@/components/TaskCard';
import { TaskForm } from '@/components/TaskForm';
import { SearchBar } from '@/components/SearchBar';
import { FilterBar } from '@/components/FilterBar';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await taskService.getTasks({
        page: currentPage,
        limit: 12,
        status: statusFilter || undefined,
        search: searchQuery || undefined,
      });

      setTasks(response.tasks);
      setTotalPages(response.pagination.totalPages);

      // Calculate stats
      const allTasks = await taskService.getTasks({ limit: 100 });
      setStats({
        total: allTasks.pagination.total,
        pending: allTasks.tasks.filter((t) => t.status === 'pending').length,
        inProgress: allTasks.tasks.filter((t) => t.status === 'in-progress')
          .length,
        completed: allTasks.tasks.filter((t) => t.status === 'completed')
          .length,
      });
    } catch (error: any) {
      toast.error('Failed to load tasks');
      console.error('Fetch tasks error:', error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, statusFilter, searchQuery]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
    }
  }, [fetchTasks, isAuthenticated]);

  const handleCreateTask = async (data: CreateTaskData) => {
    try {
      await taskService.createTask(data);
      toast.success('Task created successfully!');
      setIsModalOpen(false);
      fetchTasks();
    } catch (error: any) {
      toast.error('Failed to create task');
      throw error;
    }
  };

  const handleUpdateTask = async (data: UpdateTaskData) => {
    if (!editingTask) return;

    try {
      await taskService.updateTask(editingTask.id, data);
      toast.success('Task updated successfully!');
      setIsModalOpen(false);
      setEditingTask(undefined);
      fetchTasks();
    } catch (error: any) {
      toast.error('Failed to update task');
      throw error;
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskService.deleteTask(id);
      toast.success('Task deleted successfully!');
      fetchTasks();
    } catch (error: any) {
      toast.error('Failed to delete task');
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      await taskService.toggleTaskStatus(id);
      toast.success('Task status updated!');
      fetchTasks();
    } catch (error: any) {
      toast.error('Failed to update task status');
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(undefined);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="bg-white border-b border-dark-200 shadow-sm sticky top-0 z-30">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-2xl font-bold text-gradient">TaskFlow</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-dark-50 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {user?.name?.charAt(0) || user?.email?.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-dark-900">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-xs text-dark-500">{user?.email}</p>
                </div>
              </div>
              <Button variant="ghost" onClick={logout} size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom mt-8">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg border border-dark-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-600 mb-1">Total Tasks</p>
                <p className="text-3xl font-bold text-dark-900">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-dark-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-dark-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-dark-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-dark-400">{stats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-dark-100 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-dark-400" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-dark-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-600 mb-1">In Progress</p>
                <p className="text-3xl font-bold text-primary-600">
                  {stats.inProgress}
                </p>
              </div>
              <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                <Loader2 className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-dark-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-600">
                  {stats.completed}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="flex-1">
            <SearchBar
              value={searchQuery}
              onChange={(value) => {
                setSearchQuery(value);
                setCurrentPage(1);
              }}
            />
          </div>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="md:w-auto shadow-lg shadow-primary-600/30"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Task
          </Button>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <FilterBar
            selectedStatus={statusFilter}
            onStatusChange={(status) => {
              setStatusFilter(status);
              setCurrentPage(1);
            }}
          />
        </motion.div>

        {/* Tasks Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
          </div>
        ) : tasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-dark-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-10 h-10 text-dark-400" />
            </div>
            <h3 className="text-xl font-bold text-dark-900 mb-2">
              No tasks found
            </h3>
            <p className="text-dark-600 mb-6">
              {searchQuery || statusFilter
                ? 'Try adjusting your filters'
                : 'Create your first task to get started'}
            </p>
            {!searchQuery && !statusFilter && (
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Create Task
              </Button>
            )}
          </motion.div>
        ) : (
          <>
            <motion.div
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                    onToggleStatus={handleToggleStatus}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <Button
                  variant="ghost"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-10 h-10 rounded-lg font-medium transition-all ${
                          currentPage === page
                            ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                            : 'bg-white text-dark-700 hover:bg-dark-50 border border-dark-200'
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}
                </div>
                <Button
                  variant="ghost"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
}
