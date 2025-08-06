import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button, ButtonGroup, VStack } from '@chakra-ui/react';
import { getPelangganDetail, updatePelanggan } from 'api/pelangganService';
import SelectField from 'components/fields/SelectField';
import InputField from 'components/fields/InputField';
import Card from 'components/card/Card';
import ChakraAlert from 'components/alert/ChakraAlert';

const PelangganEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kode: '',
    nama: '',
    kategori: '',
    harga: '',
  });

  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ show: false, status: '', message: '' });

  useEffect(() => {
    getPelangganDetail(id).then((res) => {
      const barang = res.data.data;
      setForm({
        id_pelanggan: barang.id_pelanggan || '',
        nama: barang.nama || '',
        domisili: barang.domisili || '',
        jenis_kelamin: barang.jenis_kelamin || '',
      });
    }).catch(() => {
      setAlert({
        show: true,
        status: 'error',
        message: 'Gagal mengambil data pelanggan.',
      });
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setErrors({});
      const response = await updatePelanggan(id, form);
      const { status, message } = response.data;

      if (status) {
        setAlert({
          show: true,
          status: 'success',
          message: `${message}`,
        });
        navigate('/admin/pelanggan');
      }
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
        setAlert({
          show: true,
          status: 'error',
          message: error.response.data.message,
        });
      } else {
        setAlert({
          show: true,
          status: 'error',
          message: 'Terjadi kesalahan saat mengupdate data.',
        });
      }
    }
  };

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <VStack spacing={4} align="stretch" p={0}>
        {alert.show && (
          <ChakraAlert status={alert.status} message={alert.message} />
        )}
        <Card
          flexDirection="column"
          w="100%"
          overflowX={{ sm: 'scroll', lg: 'hidden' }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="ID Pelanggan"
              value={form.id_pelanggan}
              placeholder="PELANGGAN_01"
              error={errors.id_pelanggan}
              readOnly
            />

            <InputField
              label="Nama"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama pelanggan"
              error={errors.nama}
            />

            <InputField
              label="Domisili"
              name="domisili"
              value={form.domisili}
              onChange={handleChange}
              placeholder="Masukkan domisili pelanggan"
              error={errors.domisili}
            />

            <SelectField
              label="Jenis Kelamin"
              name="jenis_kelamin"
              value={form.jenis_kelamin}
              onChange={handleChange}
              placeholder="Pilih jenis kelamin"
              options={[
                { value: 'Laki-Laki', label: 'Laki-Laki' },
                { value: 'Perempuan', label: 'Perempuan' },
              ]}
              error={errors.jenis_kelamin}
            />

            <Box mt={4}>
              <ButtonGroup>
                <Button colorScheme="brand" type="submit">
                  Update
                </Button>

                <Button
                  colorScheme="orange"
                  type="button"
                  onClick={() => navigate('/admin/pelanggan')}
                >
                  Kembali
                </Button>
              </ButtonGroup>
            </Box>
          </form>
        </Card>
      </VStack>
    </Box>
  );
};

export default PelangganEdit;
